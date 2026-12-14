import { rssResponse } from '../../rss';
export const GET = (ctx: { site: URL }) => rssResponse('en', ctx.site);
