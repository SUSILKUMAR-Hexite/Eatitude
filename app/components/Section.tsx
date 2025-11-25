import clsx from "clsx"

export const Section = ({className, children, id}:{className?: string, children: React.ReactNode, id?: string}) => {
    return(
        <section className={clsx("min-h-svh w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 px-6", className)} id={id}>{children}</section>
    )
}