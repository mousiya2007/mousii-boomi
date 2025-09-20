import type * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive backdrop-blur-sm",
  {
    variants: {
      variant: {
        default:
          "bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg hover:from-blue-600 hover:to-blue-700 hover:shadow-xl hover:-translate-y-0.5 border border-white/20 transition-all duration-300",
        destructive:
          "bg-gradient-to-br from-red-500 to-red-600 text-white shadow-lg hover:from-red-600 hover:to-red-700 hover:shadow-xl hover:-translate-y-0.5 border border-white/20 transition-all duration-300",
        outline:
          "border bg-white/10 backdrop-blur-md shadow-lg hover:bg-white/20 hover:text-foreground border-white/30 hover:border-white/40 transition-all duration-300",
        secondary:
          "bg-gradient-to-br from-pink-500 to-pink-600 text-white shadow-lg hover:from-pink-600 hover:to-pink-700 hover:shadow-xl hover:-translate-y-0.5 border border-white/20 transition-all duration-300",
        ghost:
          "bg-gray-500/10 backdrop-blur-md hover:bg-gray-500/20 hover:text-foreground border border-gray-500/20 hover:border-gray-500/30 transition-all duration-300",
        link: "text-blue-500 underline-offset-4 hover:underline hover:text-blue-600 transition-colors duration-300",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />
}

export { Button, buttonVariants }
