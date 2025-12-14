import clsx from "clsx"
import { SectionAnimator } from "./SectionAnimator"

export const Section = ({className, children, id, animate = true}:{className?: string, children: React.ReactNode, id?: string, animate?: boolean}) => {
    return(
        <>
            <section className={clsx("min-h-svh w-full flex flex-col items-center justify-center gap-4 md:gap-6 lg:gap-8 px-6", className)} id={id}>
                {animate && <SectionAnimator/>}
                {children}
            </section>
        </>

    )
}