import { h5fetch } from '../utils/h5fetch';

export const getRankIndex = async () => {
    return await h5fetch('u_b/rank/rank-index/v2.0');
};
