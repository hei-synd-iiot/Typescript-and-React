function padLeft(value: string, padding: number | string) { // (1)!
    if (typeof padding === "number") { // (2)!
        return Array(padding + 1).join(" ") + value;
    }
    if (typeof padding === "string") { // (3)!
        return padding + value;
    }
    throw new Error(`Expected string or number, got '${typeof padding}'.`); // (4)!
}