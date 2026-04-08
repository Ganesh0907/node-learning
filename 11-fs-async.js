const { readFile, writeFile } = require('fs');

// Read first file
readFile('./content/first.txt', 'utf8', (err, result) => {
    if (err) {
        console.log(err);
        return;
    }

    const first = result;

    // Read second file
    readFile('./content/second.txt', 'utf8', (err, result) => {
        if (err) {
            console.log(err);
            return;
        }

        const second = result;

        // Write result to new file (FIXED: added callback)
        writeFile(
            './content/result-async.txt',
            `Here is the result: ${first}, ${second}`,
            (err) => {
                if (err) {
                    console.log(err);
                    return;
                }
                console.log("✅ File written successfully");
            }
        );
    });
});