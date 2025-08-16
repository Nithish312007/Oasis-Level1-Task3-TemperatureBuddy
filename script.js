// My quirky conversion buddy script 😎

document.getElementById('btnDoMagic').addEventListener('click', function() {
    const rawValue = document.getElementById('tempInputBox').value;
    const unit = document.getElementById('unitChooser').value;
    const outputDiv = document.getElementById('resultArea');

    // check if user typed number or some junk
    if (rawValue.trim() === "" || isNaN(rawValue)) {
        outputDiv.textContent = "⚠️ Oops! Please type a number, not gibberish.";
        return;
    }

    const num = parseFloat(rawValue);
    let c, f, k;

    if (unit === "c") {
        c = num;
        f = (num * 9 / 5) + 32;
        k = num + 273.15;
    } else if (unit === "f") {
        c = (num - 32) * 5 / 9;
        f = num;
        k = c + 273.15;
    } else if (unit === "k") {
        c = num - 273.15;
        f = (c * 9 / 5) + 32;
        k = num;
    }

    // show final result
    outputDiv.textContent = `✅ Converted: ${c.toFixed(2)} °C | ${f.toFixed(2)} °F | ${k.toFixed(2)} K`;
});