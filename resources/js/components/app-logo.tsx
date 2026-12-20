import AppLogoIcon from './app-logo-icon';

const pixelBrandStyle = {
    fontFamily: '"Silkscreen", "Press Start 2P", "VT323", monospace',
    letterSpacing: '0.04em',
};

export default function AppLogo() {
    return (
        <>
            <div className="flex aspect-square size-8 items-center justify-center rounded-md border-2 border-neutral-950 bg-[#fffaf2] text-neutral-950 shadow-[2px_2px_0px_#0a0a0a]">
                <AppLogoIcon className="size-5 fill-current text-neutral-950" />
            </div>
            <div className="ml-1.5 grid flex-1 text-left">
                <span className="truncate text-xs leading-none font-bold text-neutral-950" style={pixelBrandStyle}>
                    Back2You
                </span>
            </div>
        </>
    );
}