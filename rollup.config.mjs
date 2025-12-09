import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';
// Add any svg/react plugins you use (svgr, etc.)

export default {
  input: 'src/index.ts',
  output: [
    { file: 'dist/icons/index.js', format: 'cjs', sourcemap: true },
    { file: 'dist/icons/index.esm.js', format: 'esm', sourcemap: true }
  ],
  plugins: [
    resolve(),
    commonjs(),
    typescript({ tsconfig: './tsconfig.json' })
    // add your svg->react plugin here (e.g., svgr)
  ]
};
