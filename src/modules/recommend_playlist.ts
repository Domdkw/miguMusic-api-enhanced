import { h5fetch } from '../utils/h5fetch';

export const getRecommendPlaylist = async () => {
    return await h5fetch(`c_b/index-show/recommend-playlist/v3.0`);
};
