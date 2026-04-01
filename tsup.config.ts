import { defineConfig } from 'tsup';
import { execSync } from 'child_process';

export default defineConfig({
    entry: ['src/index.ts'],
    format: ['esm'],
    dts: false,
    clean: true,
    minify: true,
    splitting: true,
    treeshake: true,
    sourcemap: false,
    target: 'es2022',
    shims: true,
    tsconfig: 'tsconfig.json',
    onSuccess: async () => {
        // Generate custom dts for incompatibility between TS 6 and tsup
        console.log('✨ Starting Type Definitions (DTS) generation...');
        try {
            // Using 'npx tsc' ensures we use the project's local TypeScript 6.0.2 version
            execSync('npx tsc --project tsconfig.json --declaration --emitDeclarationOnly --outDir dist', {
                stdio: 'inherit'
            });
            console.log('✅ DTS generation completed successfully.');
        } catch (error) {
            console.error('❌ DTS generation failed:');
            // No need to log the error object here as 'stdio: inherit' 
            // already pipes the TSC error output to the terminal.
            process.exit(1);
        }
    }
});