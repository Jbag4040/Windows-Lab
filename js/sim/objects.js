/* Windows Lab © 2026 Jonathan Philip Mayo. All rights reserved. */
// PowerShell hands objects from command to command, not text. This file holds those objects, the rules for comparing
// and converting them, and the views that turn them into the tables and lists you see at the end of a pipeline.
export const TYPE = Symbol('type');
export const obj = (type, props) => { const o = { ...props }; Object.defineProperty(o, TYPE, { value: type, writable: true, configurable: true, enumerable: false }); return o; };
export const typeOf = v => v === null || v === undefined ? 'null' : typeof v === 'string' ? 'String' : typeof v === 'number' ? (Number.isInteger(v) ? (Math.abs(v) > 2147483647 ? 'Int64' : 'Int32') : 'Double') : typeof v === 'boolean' ? 'Boolean' : Array.isArray(v) ? 'Object[]' : v instanceof Date ? 'DateTime' : v instanceof Span ? 'TimeSpan' : v instanceof Hash ? 'Hashtable' : v instanceof Block ? 'ScriptBlock' : v instanceof Secure ? 'SecureString' : v[TYPE] ?? 'PSCustomObject';
export class Hash { constructor(pairs = []) { this.m = new Map(); for (const [k, v] of pairs) this.set(k, v); } key(k) { const l = String(k).toLowerCase(); for (const x of this.m.keys()) if (String(x).toLowerCase() === l) return x; return undefined; } get(k) { const q = this.key(k); return q === undefined ? null : this.m.get(q); } set(k, v) { this.m.set(this.key(k) ?? k, v); } has(k) { return this.key(k) !== undefined; } del(k) { this.m.delete(this.key(k)); } get size() { return this.m.size; } entries() { return [...this.m.entries()]; } }
export class Span { constructor(ms) { this.ms = ms; } }
export class Secure { constructor(s) { this.s = s; } }
export class Block { constructor(body, text, scope) { this.body = body; this.text = text; this.scope = scope; } }
export const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v) && !(v instanceof Date) && !(v instanceof Span) && !(v instanceof Hash) && !(v instanceof Block) && !(v instanceof Secure);

const p2 = x => String(x).padStart(2, '0');
export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const dateFmt = (d, f = 'M/d/yyyy h:mm:ss tt') => { const H = d.getUTCHours(), h = H % 12 || 12; const t = { yyyy: d.getUTCFullYear(), yy: String(d.getUTCFullYear()).slice(2), MMMM: MONTHS[d.getUTCMonth()], MMM: MONTHS[d.getUTCMonth()].slice(0, 3), MM: p2(d.getUTCMonth() + 1), M: d.getUTCMonth() + 1, dddd: DAYS[d.getUTCDay()], ddd: DAYS[d.getUTCDay()].slice(0, 3), dd: p2(d.getUTCDate()), d: d.getUTCDate(), HH: p2(H), H, hh: p2(h), h, mm: p2(d.getUTCMinutes()), m: d.getUTCMinutes(), ss: p2(d.getUTCSeconds()), s: d.getUTCSeconds(), tt: H < 12 ? 'AM' : 'PM' }; if (/^[gGsduDtT]$/.test(f)) f = { g: 'M/d/yyyy h:mm tt', G: 'M/d/yyyy h:mm:ss tt', s: 'yyyy-MM-ddTHH:mm:ss', d: 'M/d/yyyy', D: 'dddd, MMMM d, yyyy', t: 'h:mm tt', T: 'h:mm:ss tt', u: 'yyyy-MM-dd HH:mm:ssZ' }[f]; return f.replace(/yyyy|yy|MMMM|MMM|MM|M|dddd|ddd|dd|d|HH|H|hh|h|mm|m|ss|s|tt/g, k => t[k]); };
export const spanStr = s => { const n = Math.abs(s.ms), d = Math.floor(n / 864e5), h = Math.floor(n / 36e5) % 24, m = Math.floor(n / 6e4) % 60, c = Math.floor(n / 1e3) % 60; return (s.ms < 0 ? '-' : '') + (d ? d + '.' : '') + `${p2(h)}:${p2(m)}:${p2(c)}`; };
const numStr = v => Number.isInteger(v) ? String(v) : String(+v.toPrecision(15));
export function str(v) {
  if (v === null || v === undefined) return ''; if (typeof v === 'string') return v; if (typeof v === 'boolean') return v ? 'True' : 'False'; if (typeof v === 'number') return numStr(v);
  if (v instanceof Date) return dateFmt(v, 'MM/dd/yyyy HH:mm:ss'); if (v instanceof Span) return spanStr(v); if (Array.isArray(v)) return v.map(str).join(' '); if (v instanceof Hash) return 'System.Collections.Hashtable'; if (v instanceof Block) return v.text; if (v instanceof Secure) return 'System.Security.SecureString';
  const f = STR[v[TYPE]]; if (f) return f(v); if (!v[TYPE] || v[TYPE] === 'PSCustomObject' || /^Selected/.test(v[TYPE])) return '@{' + Object.entries(v).map(([k, x]) => `${k}=${str(x)}`).join('; ') + '}'; return v[TYPE];
}
const byName = o => o.Name; const STR = { FileInfo: o => o.FullName, DirectoryInfo: o => o.FullName, ServiceController: byName, Process: o => `System.Diagnostics.Process (${o.ProcessName})`, ADUser: o => o.DistinguishedName, ADGroup: o => o.DistinguishedName, ADComputer: o => o.DistinguishedName, LocalUser: byName, LocalGroup: byName, MatchInfo: o => o.Path ? `${o.Path}:${o.LineNumber}:${o.Line}` : o.Line, ErrorRecord: o => o.Exception.Message, Exception: o => o.Message, SecurityIdentifier: o => o.Value, WindowsIdentity: byName, Version: o => [o.Major, o.Minor, o.Build, o.Revision].filter(x => x !== undefined && x >= 0).join('.'), IPAddress: o => o.IPAddressToString, VirtualMachine: o => `VirtualMachine (Name = '${o.Name}')`, FileVersionInfo: o => o.ProductVersion, PSCredential: () => 'System.Management.Automation.PSCredential' };
export const truthy = v => v === null || v === undefined ? false : typeof v === 'boolean' ? v : typeof v === 'number' ? v !== 0 : typeof v === 'string' ? v.length > 0 : Array.isArray(v) ? (v.length === 0 ? false : v.length === 1 ? truthy(v[0]) : true) : true;
export const toNum = v => { if (typeof v === 'number') return v; if (typeof v === 'boolean') return v ? 1 : 0; if (v === null || v === undefined) return 0; if (v instanceof Date) return v.getTime(); if (v instanceof Span) return v.ms; const s = String(str(v)).trim(), m = s.match(/^(-?(?:0x[\da-f]+|\d*\.?\d+(?:e-?\d+)?))([kmgt]b)?$/i); return m ? Number(m[1]) * ({ kb: 1024, mb: 1024 ** 2, gb: 1024 ** 3, tb: 1024 ** 4 }[m[2]?.toLowerCase()] ?? 1) : s === '' ? 0 : NaN; };
export const toDate = v => { if (v instanceof Date) return v; const s = str(v).trim(); let m = s.match(/^(\d{4})-(\d\d?)-(\d\d?)(?:[T ](\d\d?):(\d\d)(?::(\d\d))?)?/); if (m) return new Date(Date.UTC(+m[1], m[2] - 1, +m[3], +(m[4] ?? 0), +(m[5] ?? 0), +(m[6] ?? 0))); m = s.match(/^(\d\d?)\/(\d\d?)\/(\d{4})(?:\s+(\d\d?):(\d\d)(?::(\d\d))?\s*(AM|PM)?)?$/i); if (m) { let h = +(m[4] ?? 0); if (/pm/i.test(m[7] ?? '') && h < 12) h += 12; if (/am/i.test(m[7] ?? '') && h === 12) h = 0; return new Date(Date.UTC(+m[3], m[1] - 1, +m[2], h, +(m[5] ?? 0), +(m[6] ?? 0))); } return null; };
export const list = v => v === null || v === undefined ? [] : Array.isArray(v) ? v : [v];
// Property access never cares about upper and lower case
export const keyOf = (o, k) => { if (Object.prototype.hasOwnProperty.call(o, k)) return k; const l = String(k).toLowerCase(); for (const x of Object.keys(o)) if (x.toLowerCase() === l) return x; return undefined; };
const ALIASP = { Process: { Name: 'ProcessName', PID: 'Id', WS: 'WorkingSet' }, ServiceController: { ServiceName: 'Name' }, NetTCPConnection: {}, FileInfo: { }, };
export function prop(v, name) {
  if (v === null || v === undefined) return null; const k = String(name).toLowerCase();
  if (typeof v === 'string') return k === 'length' ? v.length : k === 'count' ? 1 : null;
  if (Array.isArray(v)) { if (k === 'count' || k === 'length') return v.length; const r = v.map(x => prop(x, name)).filter(x => x !== null && x !== undefined); return r.length ? (r.length === 1 && v.length === 1 ? r[0] : r.flat()) : null; }
  if (k === 'psobject' && isObj(v)) return obj('PSMemberSet', { Properties: propNames(v).map(n => obj('PSNoteProperty', { MemberType: 'NoteProperty', IsSettable: true, IsGettable: true, Value: prop(v, n), TypeNameOfValue: typeof prop(v, n) === 'string' ? 'System.String' : 'System.Object', Name: n, IsInstance: true })) });
  if (v instanceof Date) return { year: v.getUTCFullYear(), month: v.getUTCMonth() + 1, day: v.getUTCDate(), hour: v.getUTCHours(), minute: v.getUTCMinutes(), second: v.getUTCSeconds(), dayofweek: DAYS[v.getUTCDay()], dayofyear: Math.ceil((v - Date.UTC(v.getUTCFullYear(), 0, 0)) / 864e5), date: new Date(Date.UTC(v.getUTCFullYear(), v.getUTCMonth(), v.getUTCDate())), ticks: v.getTime() * 1e4, timeofday: new Span(v.getTime() % 864e5) }[k] ?? null;
  if (v instanceof Span) return { days: Math.trunc(v.ms / 864e5), hours: Math.trunc(v.ms / 36e5) % 24, minutes: Math.trunc(v.ms / 6e4) % 60, seconds: Math.trunc(v.ms / 1e3) % 60, milliseconds: v.ms % 1e3, totaldays: v.ms / 864e5, totalhours: v.ms / 36e5, totalminutes: v.ms / 6e4, totalseconds: v.ms / 1e3, totalmilliseconds: v.ms, ticks: v.ms * 1e4 }[k] ?? null;
  if (v instanceof Hash) return v.has(name) ? v.get(name) : k === 'count' ? v.size : k === 'keys' ? [...v.m.keys()] : k === 'values' ? [...v.m.values()] : null;
  if (v instanceof Secure) return k === 'length' ? v.s.length : null;
  if (typeof v !== 'object') return k === 'count' || k === 'length' ? 1 : null;
  const q = keyOf(v, name); if (q !== undefined) { const x = v[q]; return typeof x === 'function' ? x(v) : x ?? null; }
  const al = ALIASP[v[TYPE]]; if (al) for (const a in al) if (a.toLowerCase() === k) return v[al[a]] ?? null;
  return k === 'count' || k === 'length' ? 1 : null;
}
export const cmp = (a, b) => { // -1, 0, 1 in the way of the left operand
  if (typeof a === 'number' || typeof a === 'boolean') { const y = toNum(b); if (!Number.isNaN(y)) return Math.sign(toNum(a) - y); }
  if (a instanceof Date) { const y = toDate(b); if (y) return Math.sign(a - y); } if (a instanceof Span) return Math.sign(a.ms - toNum(b));
  if (a === null || a === undefined) return b === null || b === undefined ? 0 : -1; if (b === null || b === undefined) return 1;
  if (isObj(a) && a[TYPE] === 'Version') { const q = v => str(v).split('.').map(Number), x = q(a), y = q(b); for (let i = 0; i < 4; i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return Math.sign((x[i] ?? 0) - (y[i] ?? 0)); return 0; }
  const x = str(a).toLowerCase(), y = str(b).toLowerCase(); return x < y ? -1 : x > y ? 1 : 0;
};
export const sortCmp = (a, b) => typeof a === 'number' && typeof b === 'number' ? Math.sign(a - b) : a instanceof Date && b instanceof Date ? Math.sign(a - b) : a instanceof Span && b instanceof Span ? Math.sign(a.ms - b.ms) : cmp(a, b);
const likeRx = (p, cs) => { const q = x => '^' + x.replace(/[.+^${}()|\\]/g, '\\$&').replace(/\*/g, '[\\s\\S]*').replace(/\?/g, '.') + '$', f = cs ? '' : 'i'; try { return new RegExp(q(p), f); } catch { return new RegExp(q(p).replace(/[[\]]/g, '\\$&'), f); } };
export const like = (s, pat, cs = false) => likeRx(str(pat), cs).test(str(s));
export const wild = p => /[*?]/.test(p);
export const rx = (p, f = 'i') => new RegExp(str(p).replace(/\(\?<(\w+)>/g, '(?<$1>').replace(/\(\?i\)/g, '').replace(/\\A/g, '^').replace(/\\z/gi, '$'), f);

// ---------------------------------------------------------------- views
const SZ = n => n === null || n === undefined ? '' : String(n);
const day = d => d ? dateFmt(d, 'M/d/yyyy').padStart(12) + dateFmt(d, 'h:mm tt').padStart(11) : '';
const when = d => d instanceof Date ? dateFmt(d) : str(d);
const G = (n, d = 2) => (n / 1024 ** 3).toFixed(d);
export const bytes = n => n >= 1024 ** 4 ? (n / 1024 ** 4).toFixed(2) + ' TB' : n >= 1024 ** 3 ? (n / 1024 ** 3).toFixed(2) + ' GB' : n >= 1024 ** 2 ? (n / 1024 ** 2).toFixed(2) + ' MB' : n >= 1024 ? (n / 1024).toFixed(2) + ' KB' : n + ' B';
// type: [columns], where a column is a name, or [label, property or function, 'r' for right-aligned]
export const VIEWS = {
  FileInfo: { group: o => `    Directory: ${o.DirectoryName ?? o.Parent}`, cols: ['Mode', ['LastWriteTime', o => day(o.LastWriteTime), 'r'], ['Length', o => SZ(o.Length), 'r'], 'Name'] },
  ServiceController: { cols: ['Status', 'Name', 'DisplayName'] },
  Process: { cols: [['NPM(K)', o => o.NPM.toFixed(2), 'r'], ['PM(M)', o => (o.PM / 1048576).toFixed(2), 'r'], ['WS(M)', o => (o.WorkingSet / 1048576).toFixed(2), 'r'], ['CPU(s)', o => o.CPU.toFixed(2), 'r'], 'Id', 'SI', 'ProcessName'] },
  AliasInfo: { cols: [['CommandType', () => 'Alias'], ['Name', 'DisplayName'], 'Version', 'Source'] },
  CommandInfo: { cols: ['CommandType', 'Name', 'Version', 'Source'] },
  MemberDefinition: { group: o => `   TypeName: ${o.TypeName}`, cols: ['Name', 'MemberType', 'Definition'] },
  EventLogRecord: { group: o => `   ProviderName: ${o.ProviderName}`, cols: [['TimeCreated', o => when(o.TimeCreated)], ['Id', 'Id', 'r'], 'LevelDisplayName', ['Message', o => o.Message.split('\n')[0]]] },
  EventLogConfiguration: { cols: ['LogMode', ['MaximumSizeInBytes', 'MaximumSizeInBytes', 'r'], 'RecordCount', 'LogName'] },
  LocalUser: { cols: ['Name', 'Enabled', 'Description'] }, LocalGroup: { cols: ['Name', 'Description'] }, LocalPrincipal: { cols: ['ObjectClass', 'Name', 'PrincipalSource'] },
  FileSystemAccessRule: { list: true }, DirectorySecurity: { group: o => `    Directory: ${o.Parent}`, cols: ['Path', 'Owner', ['Access', o => o.AccessToString.split('\n')[0] + (o.Access.length > 1 ? '…' : '')]] },
  NetIPConfiguration: { list: ['InterfaceAlias', 'InterfaceIndex', 'InterfaceDescription', 'NetProfile.Name', 'IPv4Address', 'IPv4DefaultGateway', 'DNSServer'] },
  NetIPAddress: { list: ['IPAddress', 'InterfaceIndex', 'InterfaceAlias', 'AddressFamily', 'PrefixLength', 'PrefixOrigin', 'AddressState'] },
  NetAdapter: { cols: ['Name', 'InterfaceDescription', 'ifIndex', 'Status', 'MacAddress', 'LinkSpeed'] },
  NetRoute: { cols: ['ifIndex', 'DestinationPrefix', 'NextHop', 'RouteMetric', 'PolicyStore'] },
  NetNeighbor: { cols: ['ifIndex', 'IPAddress', 'LinkLayerAddress', 'State'] },
  NetTCPConnection: { cols: ['LocalAddress', 'LocalPort', 'RemoteAddress', 'RemotePort', 'State', 'OwningProcess'] }, NetUDPEndpoint: { cols: ['LocalAddress', 'LocalPort', 'OwningProcess'] },
  DnsServerAddress: { cols: ['InterfaceAlias', ['Interface Index', 'InterfaceIndex'], 'AddressFamily', ['ServerAddresses', o => `{${list(o.ServerAddresses).join(', ')}}`]] },
  DnsRecord: { cols: ['Name', 'Type', 'TTL', 'Section', ['IPAddress', o => o.IPAddress ?? o.NameHost ?? o.NameExchange ?? o.Strings ?? '']] },
  DnsClientCache: { cols: ['Entry', ['Record Name', 'RecordName'], 'Type', ['Status', 'Status'], ['TTL', 'TimeToLive', 'r'], 'Data'] },
  DnsServerRecord: { cols: ['HostName', 'RecordType', ['Timestamp', o => o.Timestamp ? when(o.Timestamp) : '0'], ['TimeToLive', o => str(o.TimeToLive)], ['RecordData', o => str(Object.values(o.RecordData)[0])]] },
  DnsServerZone: { cols: ['ZoneName', 'ZoneType', 'IsAutoCreated', 'IsDsIntegrated', 'IsReverseLookupZone'] },
  TestConnectionResult: { list: ['ComputerName', 'RemoteAddress', 'RemotePort', 'InterfaceAlias', 'SourceAddress', 'TcpTestSucceeded'] },
  PingCommandPingReply: { group: o => `   Destination: ${o.Destination}`, cols: ['Ping', 'Source', 'Address', ['Latency(ms)', 'Latency', 'r'], ['BufferSize(B)', 'BufferSize', 'r'], 'Status'] },
  FirewallProfile: { cols: ['Name', 'Enabled', 'DefaultInboundAction', 'DefaultOutboundAction', 'LogBlocked'] },
  FirewallRule: { list: ['Name', 'DisplayName', 'DisplayGroup', 'Enabled', 'Profile', 'Direction', 'Action'] }, FirewallPort: { list: ['Protocol', 'LocalPort', 'RemotePort'] }, FirewallAddress: { list: ['LocalAddress', 'RemoteAddress'] },
  Volume: { cols: ['DriveLetter', ['FriendlyName', 'FileSystemLabel'], 'FileSystemType', 'DriveType', 'HealthStatus', ['SizeRemaining', o => bytes(o.SizeRemaining), 'r'], ['Size', o => bytes(o.Size), 'r']] },
  PSDriveInfo: { cols: ['Name', ['Used (GB)', o => o.Used == null ? '' : G(o.Used), 'r'], ['Free (GB)', o => o.Free == null ? '' : G(o.Free), 'r'], 'Provider', 'Root'] },
  Disk: { cols: ['Number', 'FriendlyName', 'HealthStatus', 'OperationalStatus', ['Total Size', o => bytes(o.Size), 'r'], 'PartitionStyle'] }, Partition: { cols: ['PartitionNumber', 'DriveLetter', ['Size', o => bytes(o.Size), 'r'], 'Type'] },
  HotFix: { cols: ['Source', 'Description', 'HotFixID', 'InstalledBy', ['InstalledOn', o => dateFmt(o.InstalledOn, 'M/d/yyyy')]] },
  ScheduledTask: { cols: ['TaskPath', 'TaskName', 'State'] }, ScheduledTaskInfo: { list: ['LastRunTime', 'LastTaskResult', 'NextRunTime', 'NumberOfMissedRuns', 'TaskName'] },
  PSSession: { cols: ['Id', 'Name', 'Transport', 'ComputerName', 'State', 'Availability'] }, PSJob: { cols: ['Id', 'Name', ['PSJobTypeName', 'PSJobTypeName'], 'State', 'HasMoreData', 'Location', 'Command'] },
  ADUser: { list: true }, ADGroup: { list: true }, ADComputer: { list: true }, ADObject: { list: true }, SmbShare: { cols: ['Name', 'ScopeName', 'Path', 'Description'] }, SmbShareAccess: { cols: ['Name', 'ScopeName', 'AccountName', 'AccessControlType', 'AccessRight'] }, SmbConnection: { cols: ['ServerName', 'ShareName', 'UserName', 'Dialect', 'NumOpens'] }, SmbSession: { cols: ['SessionId', 'ClientComputerName', 'ClientUserName', 'NumOpens'] }, SmbOpenFile: { cols: ['FileId', 'SessionId', 'Path', 'ClientComputerName', 'ClientUserName'] }, SmbMapping: { cols: ['Status', 'LocalPath', 'RemotePath'] },
  Feature: { cols: [['Display Name', o => (o.Installed ? '[X] ' : '[ ] ') + o.DisplayName], 'Name', ['Install State', 'InstallState']] }, FeatureResult: { cols: ['Success', 'RestartNeeded', 'ExitCode', ['Feature Result', o => `{${list(o.FeatureResult).join(', ')}}`]] },
  Website: { cols: ['Name', 'ID', 'State', 'PhysicalPath', 'Bindings'] }, AppPool: { cols: ['Name', 'State', 'ManagedRuntimeVersion', 'Identity'] },
  X509Certificate2: { group: o => `   PSParentPath: Microsoft.PowerShell.Security\\Certificate::${o.Store}`, cols: ['Thumbprint', 'Subject', ['NotAfter', o => dateFmt(o.NotAfter, 'M/d/yyyy')]] },
  VirtualMachine: { cols: ['Name', 'State', ['CPUUsage(%)', 'CPUUsage', 'r'], ['MemoryAssigned(M)', o => Math.round(o.MemoryAssigned / 1048576), 'r'], ['Uptime', o => str(o.Uptime)], 'Status', 'Version'] }, VMSnapshot: { cols: ['VMName', 'Name', 'SnapshotType', ['CreationTime', o => when(o.CreationTime)]] }, VMSwitch: { cols: ['Name', 'SwitchType', 'NetAdapterInterfaceDescription'] },
  DhcpScope: { cols: ['ScopeId', 'SubnetMask', 'Name', 'State', 'StartRange', 'EndRange', 'LeaseDuration'] }, DhcpLease: { cols: ['IPAddress', 'ScopeId', 'ClientId', 'HostName', 'AddressState', ['LeaseExpiryTime', o => when(o.LeaseExpiryTime)]] }, DhcpScopeStats: { cols: ['ScopeId', 'Free', 'InUse', 'PercentageInUse', 'Reserved', 'Pending'] }, DhcpReservation: { cols: ['IPAddress', 'ScopeId', 'ClientId', 'Name', 'Type', 'Description'] }, DhcpOption: { cols: ['OptionId', 'Name', 'Type', ['Value', o => `{${list(o.Value).join(', ')}}`]] },
  GenericMeasureInfo: { list: ['Count', 'Average', 'Sum', 'Maximum', 'Minimum', 'Property'] }, TextMeasureInfo: { cols: ['Lines', 'Words', 'Characters', 'Property'] }, GroupInfo: { cols: [['Count', 'Count', 'r'], 'Name', ['Group', o => `{${o.Group.slice(0, 4).map(str).join(', ')}${o.Group.length > 4 ? '…' : ''}}`]] },
  PathInfo: { cols: ['Path'] }, ComputerChange: { cols: ['HasSucceeded', 'ComputerName'] }, HistoryInfo: { cols: [['Id', 'Id', 'r'], 'CommandLine'] }, ModuleInfo: { cols: ['ModuleType', 'Version', 'Name', ['ExportedCommands', o => `{${list(o.ExportedCommands).slice(0, 3).join(', ')}…}`]] },
  Win32_OperatingSystem: { cols: ['SystemDirectory', 'BuildNumber', 'RegisteredUser', 'SerialNumber', 'Version'] }, Win32_ComputerSystem: { cols: ['Name', 'PrimaryOwnerName', 'Domain', ['TotalPhysicalMemory', 'TotalPhysicalMemory', 'r'], 'Model', 'Manufacturer'] }, Win32_LogicalDisk: { cols: ['DeviceID', 'DriveType', 'ProviderName', 'VolumeName', ['Size', 'Size', 'r'], ['FreeSpace', 'FreeSpace', 'r'], 'PSComputerName'] }, Win32_BIOS: { list: ['SMBIOSBIOSVersion', 'Manufacturer', 'Name', 'SerialNumber', 'Version'] }, Win32_Service: { cols: ['ProcessId', 'Name', 'StartMode', 'State', 'Status', 'ExitCode'] },
  PerformanceCounterSampleSet: { cols: [['Timestamp', o => when(o.Timestamp)], ['CounterSamples', o => o.CounterSamples.map(s => `${s.Path} : ${s.CookedValue}`).join('  ')]] }, PerformanceCounterSample: { cols: ['Path', 'InstanceName', ['CookedValue', 'CookedValue', 'r']] },
  FileHash: { cols: ['Algorithm', 'Hash', 'Path'] }, PackageRow: { cols: ['Name', 'Id', 'Version'] }, Printer: { cols: ['Name', 'ComputerName', 'Type', 'DriverName', 'PortName', 'Shared', 'PrinterStatus'] }, PrintJob: { cols: ['Id', 'PrinterName', 'DocumentName', 'UserName', ['SubmittedTime', o => when(o.SubmittedTime)], 'JobStatus'] },
  Gpo: { list: ['DisplayName', 'DomainName', 'Owner', 'Id', 'GpoStatus', 'Description', 'CreationTime', 'ModificationTime'] }, ExecutionPolicyScope: { cols: ['Scope', 'ExecutionPolicy'] }, WSManItem: { cols: ['Type', 'Name', 'Value'] }, BitLockerVolume: { group: o => `   ComputerName: ${o.ComputerName}`, cols: ['VolumeType', 'MountPoint', 'VolumeStatus', ['EncryptionPercentage', 'EncryptionPercentage', 'r'], ['KeyProtector', o => `{${list(o.KeyProtector).map(k => k.KeyProtectorType).join(', ')}}`], 'ProtectionStatus'] },
  Hashtable: { cols: ['Name', ['Value', o => str(o.Value)]] }, RegistryKey: { group: o => `    Hive: ${o.Hive}`, cols: ['Name', ['Property', o => o.PropertyText]] }, WindowsCapability: { list: ['Name', 'State'] }, VpnConnection: { list: ['Name', 'ServerAddress', 'TunnelType', 'AuthenticationMethod', 'SplitTunneling', 'RememberCredential', 'ConnectionStatus'] },
  PSSessionConfiguration: { list: ['Name', 'PSVersion', 'Permission'] }, ADReplPartner: { cols: ['Server', 'Partner', ['LastReplicationSuccess', o => when(o.LastReplicationSuccess)], 'LastReplicationResult'] }, MpThreatDetection: { list: true }, SmbServerConfiguration: { list: true },
};
for (const [a, b] of [['DirectoryInfo', 'FileInfo'], ['FileSecurity', 'DirectorySecurity']]) VIEWS[a] = VIEWS[b];

const cellStr = v => v === null || v === undefined ? '' : v instanceof Date ? dateFmt(v) : Array.isArray(v) ? `{${v.slice(0, 4).map(str).join(', ')}${v.length > 4 ? '…' : ''}}` : v instanceof Hash ? `{${v.entries().map(([k, x]) => `[${k}, ${str(x)}]`).join(', ')}}` : str(v);
const cut = (s, w) => s.length > w ? (w > 1 ? s.slice(0, w - 1) + '…' : s.slice(0, w)) : s;
export function table(rows, cols, width = 120, { hide = false, wrap = false } = {}) {
  const C = cols.map(c => typeof c === 'string' ? { l: c, g: o => prop(o, c) } : { l: c[0], g: typeof c[1] === 'function' ? c[1] : o => prop(o, c[1]), r: c[2] === 'r' });
  const data = rows.map(r => C.map(c => c.g(r)));
  C.forEach((c, i) => { if (!c.r) c.r = data.some(d => typeof d[i] === 'number') && data.every(d => typeof d[i] === 'number' || d[i] == null); });
  const cells = data.map(d => d.map(v => cellStr(v).replace(/\r?\n/g, ' '))), W = C.map((c, i) => Math.max(c.l.length, ...cells.map(r => r[i].length)));
  let total = W.reduce((a, b) => a + b + 1, -1); const min = C.map((c, i) => Math.min(W[i], Math.max(6, Math.min(c.l.length, 14))));
  while (total > width) { let k = -1; W.forEach((w, i) => { if (w > min[i] && (k < 0 || w > W[k])) k = i; }); if (k < 0) break; W[k]--; total--; }
  while (total > width && C.length > 1) { total -= W.pop() + 1; C.pop(); cells.forEach(r => r.pop()); } // what does not fit is left out, as in a real console
  const pad = (s, i) => { s = cut(s, W[i]); return C[i].r ? s.padStart(W[i]) : s.padEnd(W[i]); }, line = r => r.map(pad).join(' ').trimEnd();
  const out = hide ? [] : [line(C.map(c => c.l)), line(C.map((c, i) => '-'.repeat(Math.min(c.l.length, W[i]))))];
  if (wrap) for (const r of data) { const parts = r.map((v, i) => { const s = cellStr(v).replace(/\r?\n/g, ' '), o = []; for (let k = 0; k < Math.max(1, s.length); k += W[i]) o.push(s.slice(k, k + W[i])); return o; }), h = Math.max(...parts.map(p => p.length)); for (let k = 0; k < h; k++) out.push(line(parts.map(p => p[k] ?? ''))); } else for (const r of cells) out.push(line(r));
  return out;
}
export function listView(rows, props, width = 120) {
  const out = []; for (const o of rows) { const names = props ?? propNames(o), pairs = names.map(n => typeof n === 'string' ? [n, n.includes('.') ? n.split('.').reduce((a, k) => prop(a, k), o) : prop(o, n)] : [n[0], typeof n[1] === 'function' ? n[1](o) : prop(o, n[1])]), w = Math.max(...pairs.map(p => p[0].length), 1); for (const [k, v] of pairs) { const s = cellStr(v), lead = k.padEnd(w) + ' : ', room = Math.max(20, width - lead.length), ls = s.split(/\r?\n/).flatMap(x => { const r = []; do { r.push(x.slice(0, room)); x = x.slice(room); } while (x); return r; }); out.push(lead + ls[0]); for (const l of ls.slice(1)) out.push(' '.repeat(lead.length) + l); } out.push(''); } return out;
}
export const propNames = o => o instanceof Hash ? [...o.m.keys()] : Object.keys(o);
export const FORMAT = 'FormatText'; // output of Format-Table and Format-List: finished text, no longer an object
export function render(items, width = 120) { // what the end of a pipeline looks like on the screen
  const out = []; let k = 0;
  const simple = v => v === null || v === undefined || typeof v !== 'object' || v instanceof Date;
  while (k < items.length) {
    const v = items[k];
    if (v === null || v === undefined) { k++; continue; }
    if (simple(v)) { out.push(v instanceof Date ? '\n' + dateFmt(v, 'dddd, MMMM d, yyyy h:mm:ss tt') + '\n' : str(v)); k++; continue; }
    if (Array.isArray(v)) { out.push(render(v, width)); k++; continue; }
    if (v instanceof Block) { out.push(v.text); k++; continue; } if (v instanceof Secure) { out.push('System.Security.SecureString'); k++; continue; }
    if (v[TYPE] === FORMAT) { out.push(v.at ? v.at(width > 200 ? 120 : width) : v.text); k++; continue; }
    if (v instanceof Span) { const n = v.ms; out.push(['', ...listView([{ Days: prop(v, 'Days'), Hours: prop(v, 'Hours'), Minutes: prop(v, 'Minutes'), Seconds: prop(v, 'Seconds'), Milliseconds: n % 1e3, TotalDays: +(n / 864e5).toFixed(4), TotalHours: +(n / 36e5).toFixed(4), TotalMinutes: +(n / 6e4).toFixed(2), TotalSeconds: n / 1e3 }])].join('\n')); k++; continue; }
    if (v[TYPE] === 'MatchInfo') { const run = []; while (items[k]?.[TYPE] === 'MatchInfo') run.push(items[k++]); out.push('\n' + run.map(o => { const pre = o.Path ? `${o.Path.replace(/^.*\\/, '')}:${o.LineNumber}:` : ''; return o.Ctx ? [...o.Ctx[0].map(l => '  ' + pre + l), '> ' + pre + o.Line, ...o.Ctx[1].map(l => '  ' + pre + l)].join('\n') : pre + o.Line; }).join('\n') + '\n'); continue; }
    if (v instanceof Hash) { const run = []; while (items[k] instanceof Hash) run.push(...items[k++].entries().map(([Name, Value]) => ({ Name, Value }))); out.push(['', ...table(run, VIEWS.Hashtable.cols, width), ''].join('\n')); continue; }
    const t = v[TYPE], fam = VIEWS[t], first = Object.keys(v).join(), run = []; while (k < items.length && !simple(items[k]) && isObj(items[k]) && items[k][TYPE] !== FORMAT && (items[k][TYPE] === t || (fam && VIEWS[items[k][TYPE]] === fam)) && (fam || Object.keys(items[k]).join() === first || run.length)) run.push(items[k++]);
    const remote = run.some(o => o.PSComputerName) && fam?.cols;
    if (fam?.cols) { const cols = remote && !fam.cols.includes('PSComputerName') ? [...fam.cols, 'PSComputerName'] : fam.cols; if (fam.group) { let g = null, part = []; const flush = () => { if (part.length) out.push(['', g, '', ...table(part, cols, width), ''].join('\n')); part = []; }; for (const o of run) { const h = fam.group(o); if (h !== g) { flush(); g = h; } part.push(o); } flush(); } else out.push(['', ...table(run, cols, width), ''].join('\n')); }
    else if (fam?.list) { const names = Array.isArray(fam.list) ? fam.list : null; out.push(['', ...listView(run, names && run.some(o => o.PSComputerName) ? [...names, 'PSComputerName'] : names, width)].join('\n')); }
    else { const names = propNames(run[0]); if (!names.length) { out.push(''); continue; } out.push(['', ...(names.length <= 4 || (names.length === 5 && names.includes('PSComputerName')) ? [...table(run, names, width), ''] : listView(run, null, width))].join('\n')); }
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n');
}
