import { createServer } from 'node:http'
import { createApplication } from './app';


async function main() {
    try {
        const server = createServer(createApplication());
        const PORT: number = 3000;

        server.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    } catch (err) {
        console.error(`Error Starting http server`)
    }
}

main();