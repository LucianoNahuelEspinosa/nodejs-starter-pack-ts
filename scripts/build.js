import * as esbuild from 'esbuild';
import { execSync } from 'child_process';
import { rmSync } from 'fs';

/**
 * Formats duration in milliseconds to a human-readable string
 */
const formatTime = (ms) => {
    if (ms < 1000) return `${ms.toFixed(2)}ms`;
    
    const seconds = Math.floor(ms / 1000);
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    const remainingMs = Math.floor(ms % 1000);

    let result = '';
    if (minutes > 0) result += `${minutes}m `;
    if (seconds > 0) result += `${remainingSeconds}s `;
    result += `${remainingMs}ms`;
    
    return result.trim();
}

const build = async () => {
    const start = performance.now();
    console.log('🚀 Starting build with esbuild...');

    try {
        rmSync('dist', { recursive: true, force: true });

        await esbuild.build({
            entryPoints: ['src/index.ts'],
            bundle: true,
            minify: true,
            format: 'esm',
            platform: 'node',
            target: 'node22',
            outfile: 'dist/index.js',
            packages: 'external',
            alias: {
                '@': './src'
            },
        });

        console.log('✨ Generating type definitions (DTS)...');
        execSync('npx tsc --project tsconfig.json --declaration --emitDeclarationOnly --outDir dist', {
            stdio: 'inherit'
        });

        const end = performance.now();
        const duration = formatTime(end - start);
        console.log(`\n✅ Build completed successfully in ${duration}.`);
    } catch (error) {
        console.error('\n❌ Build failed:', error);
        process.exit(1);
    }
}

build();