// author: Domdkw
// 2027年1月1日10点22分
import { ckfetch } from '../utils/h5fetch';
import { signV5 } from '../utils/native_lib';

/**
 * 获取云盘音乐列表
 * @param pacmtoken 用户token
 * @returns 云盘音乐列表
 */
export const getCloudList = async (pacmtoken: string, start: number = 0) => {
    const path = '/MIGUM3.0/user/cloud/music/list/v2.0', params = `start=${start}&type=0`
    const signed = signV5.sign(path, params);
    const { data, cookies } = await ckfetch("c" + path + "?" + params, {
        cookie: { pacmtoken },
        headers: {
            channel: "0146931",
            version: "7.41.13",
            ua: "Android_migu",
            pkgName: "cmccwm.mobilemusic",
            ...signed,
        },
    });

    return { data, newPacmToken: cookies.pacmtoken || '' };
};