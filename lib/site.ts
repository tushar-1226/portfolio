const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://tusharonline.in';

export const siteUrl = configuredSiteUrl.replace(/\/$/, '');
export const siteName = 'Tushar Kumar';
export const contactEmail = 'thetushar1226@gmail.com';
export const socialLinks = {
  github: 'https://github.com/tushar-1226',
  linkedin: 'https://www.linkedin.com/in/Tusharkumar',
  x: 'https://x.com/the_name_Tushar',
};
