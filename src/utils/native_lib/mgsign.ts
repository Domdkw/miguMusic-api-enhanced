/**
 * libmgsign.so (public)
 * Date: 2027年1月1日10点16分
 * Author: Domdkw
 * License: GPL-3.0
 */

const INIT_STATE_BYTE = 0x7A;

const KEY_LEN = 32;

const MD5_T = new Uint32Array([
    0xd76aa478, 0xe8c7b756, 0x242070db, 0xc1bdceee,
    0xf57c0faf, 0x4787c62a, 0xa8304613, 0xfd469501,
    0x698098d8, 0x8b44f7af, 0xffff5bb1, 0x895cd7be,
    0x6b901122, 0xfd987193, 0xa679438e, 0x49b40821,
    0xf61e2562, 0xc040b340, 0x265e5a51, 0xe9b6c7aa,
    0xd62f105d, 0x02441453, 0xd8a1e681, 0xe7d3fbc8,
    0x21e1cde6, 0xc33707d6, 0xf4d50d87, 0x455a14ed,
    0xa9e3e905, 0xfcefa3f8, 0x676f02d9, 0x8d2a4c8a,
    0xfffa3942, 0x8771f681, 0x6d9d6122, 0xfde5380c,
    0xa4beea44, 0x4bdecfa9, 0xf6bb4b60, 0xbebfbc70,
    0x289b7ec6, 0xeaa127fa, 0xd4ef3085, 0x04881d05,
    0xd9d4d039, 0xe6db99e5, 0x1fa27cf8, 0xc4ac5665,
    0xf4292244, 0x432aff97, 0xab9423a7, 0xfc93a039,
    0x655b59c3, 0x8f0ccc92, 0xffeff47d, 0x85845dd1,
    0x6fa87e4f, 0xfe2ce6e0, 0xa3014314, 0x4e0811a1,
    0xf7537e82, 0xbd3af235, 0x2ad7d2bb, 0xeb86d391,
]);

const SHIFTS = new Uint8Array([
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20,
    4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23, 4, 11, 16, 23,
    6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21,
]);

function rol32(x: number, n: number): number {
    return ((x << n) | (x >>> (32 - n))) >>> 0;
}

function toBytes(input: string | Uint8Array): Uint8Array {
    return typeof input === 'string' ? new TextEncoder().encode(input) : input;
}

export function compress(state: [number, number, number, number], block: Uint8Array, offset: number): void {
    let a = state[0];
    let b = state[1];
    let c = state[2];
    let d = state[3];

    const view = new DataView(block.buffer, block.byteOffset + offset, 64);
    const m = new Uint32Array(16);
    for (let i = 0; i < 16; i++) {
        m[i] = view.getUint32(i * 4, true);
    }

    for (let i = 0; i < 64; i++) {
        let f: number;
        let g: number;
        if (i < 16) {
            f = (b & c) | (~b & d);
            g = i;
        } else if (i < 32) {
            f = (b & d) | (c & ~d);
            g = (5 * i + 1) & 15;
        } else if (i < 48) {
            f = b ^ c ^ d;
            g = (3 * i + 5) & 15;
        } else {
            f = c ^ (b | ~d);
            g = (7 * i) & 15;
        }

        f = (f + a + MD5_T[i] + m[g]) >>> 0;
        const nextB = (b + rol32(f, SHIFTS[i])) >>> 0;
        const oldD = d;
        d = c;
        c = b;
        b = nextB;
        a = oldD;
    }

    state[0] = (state[0] + a) >>> 0;
    state[1] = (state[1] + b) >>> 0;
    state[2] = (state[2] + c) >>> 0;
    state[3] = (state[3] + d) >>> 0;
}

export function mgSign(data: string | Uint8Array, key: string | Uint8Array, initState: [number, number, number, number]): string {
    const dataBytes = toBytes(data);
    const keyBytes = toBytes(key);

    if (keyBytes.length < KEY_LEN) {
        throw new Error('key 至少需要 32 字节');
    }

    const transformed = new Uint8Array(dataBytes.length + KEY_LEN);
    let stateByte = INIT_STATE_BYTE;
    let pos = 0;
    for (let i = 0; i < dataBytes.length; i++) {
        stateByte = (stateByte + 2 * dataBytes[i] + 1) & 0xff;
        transformed[pos++] = stateByte;
    }
    for (let i = 0; i < KEY_LEN; i++) {
        stateByte = (stateByte + 2 * keyBytes[i] + 1) & 0xff;
        transformed[pos++] = stateByte;
    }

    const state: [number, number, number, number] = [initState[0], initState[1], initState[2], initState[3]];
    const fullBlocks = Math.floor(pos / 64);
    for (let i = 0; i < fullBlocks; i++) {
        compress(state, transformed, i * 64);
    }

    const restLen = pos - fullBlocks * 64;
    if (restLen > 0) {
        const finalBlock = new Uint8Array(64);
        finalBlock.set(transformed.subarray(fullBlocks * 64, pos), 0);
        finalBlock[restLen] = 0x80;
        compress(state, finalBlock, 0);
    }

    let hex = '';
    for (let i = 0; i < 4; i++) {
        const word = state[i];
        for (let j = 0; j < 4; j++) {
            hex += ((word >>> (j * 8)) & 0xff).toString(16).padStart(2, '0').toUpperCase();
        }
    }
    return hex;
}
