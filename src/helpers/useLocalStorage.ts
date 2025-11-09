import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';

type OptionsType = {
    tabSync: boolean
}

export const useLocalStorage = <ValueType>(
    key: string,
    initialValue: ValueType,
    options: OptionsType = {
        tabSync: false
    }
): [ValueType, Dispatch<SetStateAction<ValueType>>] => {
    const fromEventRef = useRef(false);
    const [value, setValue] = useState<ValueType>(() => {
        try {
            const storedValue = JSON.parse(window.localStorage.getItem(key));
            return storedValue ? storedValue : initialValue;
        } catch (error) {
            return initialValue;
        }
    });

    useEffect(() => {
        if (!fromEventRef.current) {
            try {
                window.localStorage.setItem(key, JSON.stringify(value));
            } catch (error) {
              window.localStorage.setItem(key, initialValue);
            }
        } else {
            fromEventRef.current = false;
        }

        fromEventRef.current = false;
    }, [key, value]);

    useEffect(() => {
        const handleStorage = (event) => {
            if ((key === event.key) && (event.oldValue !== event.newValue) && options.tabSync) {
                fromEventRef.current = true;
                setValue(event.newValue);
            }
        };

        window.addEventListener('storage', handleStorage);

        return () => {
            window.removeEventListener('storage', handleStorage);
        };
    }, [key, initialValue]);

    return [value, setValue];
};
