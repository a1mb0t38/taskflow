import "dotenv/config"

export const env = {
    PORT: (process.env.PORT ?? 9000),
}