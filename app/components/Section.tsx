export const Section = ({className, children, id}:{className?: string, children: React.ReactNode, id?: string}) => {
    return(
        <section className={`${className} min-h-svh w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 px-6`} id={id}>{children}</section>
    )
}