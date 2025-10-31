tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: '#3B82F6',
                secondary: '#6B7280',
            },
            animation: {
                'skill-progress': 'skill-progress 1s ease-in-out',
            },
            keyframes: {
                'skill-progress': {
                    '0%': { width: '0%' },
                    '100%': { width: 'var(--progress)' },
                },
            },
        },
    },
    plugins: [],
}