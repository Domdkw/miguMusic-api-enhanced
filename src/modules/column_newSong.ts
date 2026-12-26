import { h5fetch } from '../utils/h5fetch';

/**
 * 新歌速递
 * @returns 
 */
export const getNewSongList = async () => {
    return await h5fetch(`c_21/template/get-new-music-list-header`);
};
