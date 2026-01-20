import axios from 'axios';

export const getGoogleUser = async (code: string) => {
    const { data } = await axios.post('https://oauth2.googleapis.com/token', {
        client_id: process.env.GOOGLE_CLIENT_ID,
        client_secret: process.env.GOOGLE_CLIENT_SECRET,
        code,
        redirect_uri: process.env.GOOGLE_REDIRECT_URI,
        grant_type: 'authorization_code',
    });

    const { access_token, id_token } = data;

    // Get user info
    const { data: user } = await axios.get('https://www.googleapis.com/oauth2/v1/userinfo', {
        headers: { Authorization: `Bearer ${access_token}` },
    });

    return user;
};

export const getGithubUser = async (code: string) => {
    const { data } = await axios.post('https://github.com/login/oauth/access_token', {
        client_id: process.env.GITHUB_CLIENT_ID,
        client_secret: process.env.GITHUB_CLIENT_SECRET,
        code,
    }, {
        headers: { Accept: 'application/json' }
    });

    const { access_token } = data;

    const { data: user } = await axios.get('https://api.github.com/user', {
        headers: { Authorization: `Bearer ${access_token}` },
    });

    // GitHub email might be private, need separate call usually, but MVP:
    return { ...user, email: user.email || `${user.login}@github.com` };
};
