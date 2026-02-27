import { persist } from 'zustand/middleware';
import { create } from 'zustand';

const togglebar = create(
    persist(
        (set) => ({
            bar: false,

            togglebtn: () => set((state) => ({ bar: !state.bar }))
        }),
        {
            name: "toggle-bar"
        }
    )
)

export default togglebar;