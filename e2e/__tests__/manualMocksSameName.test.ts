/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import runJest from '../runJest';

const DIR = 'manual-mocks-same-name';

test('each module resolves its own adjacent manual mock', () => {
  const {stderr, exitCode} = runJest(DIR, ['--no-cache']);

  expect(stderr).toMatch(/PASS .*module1\.test\.js/);
  expect(stderr).toMatch(/PASS .*module2\.test\.js/);
  expect(exitCode).toBe(0);
});

test('does not warn about duplicate manual mocks that are in separate directories', () => {
  const {stdout, stderr} = runJest(DIR, ['--no-cache']);

  expect(stdout + stderr).not.toMatch(/duplicate manual mock found/);
});
