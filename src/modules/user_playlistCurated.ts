import { ckfetch } from '../utils/h5fetch';

/**
 * 获取精选歌单
 * @param pacmtoken 用户token
 */
export const getUserCuratedPlaylist = async (pacmtoken: string) => {
    const { data, cookies } = await ckfetch('https://app.c.nf.migu.cn/bmw/playlist-square/curated-playlist/v1.0', {
        cookie: { pacmtoken },
        headers: { "channel": "0146931", "version": "8.9.0"} // 全可选
    });
    return { data, newPacmToken: cookies.pacmtoken || '' };
};