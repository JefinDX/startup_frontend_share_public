import { useEffect, useState } from "react";

export default function useCustom(defVal?: string) {
    const [value, setValue] = useState(defVal || '')

    // useEffect(() => setValue("abc"), [])
    return value
}