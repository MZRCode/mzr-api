module.exports = {
    handleError: function (data) {
        if (!data || typeof data !== 'object') throw new Error('[MZR API] Unknown API error.');

        const { error, errorDescription } = data;
        throw new Error(`[${error || 'MZR API'}] ${errorDescription || 'An error occurred.'}`);
    }
};