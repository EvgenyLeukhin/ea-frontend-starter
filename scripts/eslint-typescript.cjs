const Module = require('node:module');
const path = require('node:path');

// TypeScript 7 не отдаёт compiler API. Для ESLint подменяем его на TypeScript 6.
const ts6PackageDir = path.dirname(
  require.resolve('@typescript/typescript6/package.json'),
);
const resolveFilename = Module._resolveFilename;

Module._resolveFilename = function (request, parent, isMain, options) {
  if (request === 'typescript' || request.startsWith('typescript/')) {
    const subpath =
      request === 'typescript' ? '' : request.slice('typescript/'.length);

    return subpath
      ? path.join(ts6PackageDir, subpath)
      : path.join(ts6PackageDir, 'lib/typescript.js');
  }

  return resolveFilename.call(this, request, parent, isMain, options);
};
