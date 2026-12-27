import { h5fetch } from '../utils/h5fetch';

export const getSingerSong = async (singerId: string, page: number = 1) => {
    return await h5fetch(`c_b/singer/song/v1.0?pageNo=${page}&singerId=${singerId}&type=1`);
};
