window.loadTafFitParser = function () {
    if (!window.tafFitParserPromise) {
        window.tafFitParserPromise = import('https://cdn.jsdelivr.net/npm/fit-file-parser@6.2.10/+esm')
            .then(module => {
                if (typeof module.default !== 'function') {
                    throw new Error('O leitor de arquivos FIT não foi carregado corretamente.');
                }
                return module.default;
            })
            .catch(error => {
                window.tafFitParserPromise = null;
                throw error;
            });
    }

    return window.tafFitParserPromise;
};
