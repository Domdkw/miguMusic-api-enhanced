import { ckfetch } from '../utils/h5fetch';

/**
 * 添加评论
 * @param pacmtoken 用户token
 * @param commentInfo 评论内容
 * @param resourceId 资源id
 * @param resourceType 资源类型
 * @param targetCommentId 目标评论id
 * @returns 添加结果，包含新pacmtoken
 */
export const addComment = async (pacmtoken: string, text: string, resourceId: string, resourceType?: string, targetCommentId?: string) => {
    const { data, cookies } = await ckfetch(
        "https://c.musicapp.migu.cn/h5-user-api/add/comment/v1.0",
        {
            method: "GET",
            params: {
                commentInfo: text,
                resourceId,
                resourceType: resourceType || "2",
                targetCommentId: targetCommentId || "",
                platformType: "1",
            },
            cookie: { pacmtoken },
        },
    );
    return { data, newPacmToken: cookies.pacmtoken || '' };
};
