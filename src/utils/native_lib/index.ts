import { mgSign } from './mgsign';


const INIT_STATE: readonly [number, number, number, number][] = [
    [0x67452301, 0xEFCDAB89, 0x98BADCFE, 0x10325476],// standard
    [0x67452301, 0x10325476, 0x98BADCFE, 0xEFCDAB89],// BD
];

// CE / averionid
const DEFAULT_MID = [
    // ip=192.168.1.2&deviceId=abcdefghijklmnop
    'CCD391889AA2A0896899859E827B8DA5C8D9BDBAC6B9D69593C3BAD1B9AFCEA9CCCDBFC3CEDEE1C8',
];

const CERT_KEY = '308202333082019ca00302010202044d';

export const signV5 = {
    signVersion: 'V005',
    initState: INIT_STATE[1],
    ce: DEFAULT_MID[0],
    sign: (path: string, query: string, MID?: string, timestamp: number = Date.now()) => {
        const ce = MID || signV5.ce;
        const ts = String(timestamp);
        const data = `${path}?${query}${ce}${ts}`;
        const sign = mgSign(data, CERT_KEY, signV5.initState);
        return {
            sign,
            signVersion: signV5.signVersion,
            timestamp: ts,
            ce: ce,
            logId: ts,
        };
    },
};

export { mgSign };
