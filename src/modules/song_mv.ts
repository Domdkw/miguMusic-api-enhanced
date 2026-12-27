import { h5fetch } from '../utils/h5fetch';

/**
 * 获取歌曲的 MV 视频
 * @param songId 歌曲ID
 * @returns MV视频信息
 */
export const getMvBySong = async (songId: string) => {
    return await h5fetch(`c_2_s/mv-player/video/v1.0?songId=${songId}`
        ,{
            headers: {
                "channel": "0146921"
            }
        }
    );
};
