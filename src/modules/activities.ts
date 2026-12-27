import { h5fetch } from '../utils/h5fetch';

export const getActivities = async () => {
    return await h5fetch(`u_31/template/index-activity/release`);
};
