import express from 'express';
import type { Express } from 'express';
import type { NextFunction, Request, Response } from 'express';
import { authenticationMiddleware } from './middleware/auth-middleware';
import { authRouter } from './auth/routes';

export function createApplication(): Express {
    const app = express()

    app.use(express.json())
    app.use(authenticationMiddleware())


    app.get('/', (req, res) => {
        return res.json({ message: 'Welcome to ChaiCode Auth Service' })
    })

    app.use('/auth', authRouter)

    app.use((err: SyntaxError, req: Request, res: Response, next: NextFunction) => {
        if ('body' in err) {
            return res.status(400).json({ message: 'invalid JSON body' })
        }

        return next(err)
    })

    return app
}
