import { expect } from 'vitest';
import * as matchers from '@testing-library/jest-dom/matchers';

// Estende as funcionalidades de expect() do Vitest
// com os matchers do jest-dom, como .toBeInTheDocument()
expect.extend(matchers);