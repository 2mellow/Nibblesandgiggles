
const host = "kilos1.c7c2mmm4w1nc.eu-north-1.rds.amazonaws.com";
const username = "admin";
const password = "admin0720724960";

export const getClient = async () => {
    return await new Client().connect({
        hostname: host,
        username: username,
        db: "studio",
        password: password,
    });
};
