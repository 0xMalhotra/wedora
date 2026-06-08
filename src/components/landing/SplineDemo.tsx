'use client'

import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
 
export function SplineDemo() {
  return (
    <section className="section-padding bg-warm-white flex items-center justify-center">
      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="w-full h-[500px] bg-charcoal relative overflow-hidden rounded-none border-none">
          <Spotlight
            className="-top-40 left-0 md:left-60 md:-top-20"
            fill="white"
          />
          
          <div className="flex flex-col md:flex-row h-full">
            {/* Left content */}
            <div className="flex-1 p-8 md:p-16 relative z-10 flex flex-col justify-center">
              <h1 className="font-heading text-4xl md:text-6xl font-light text-white leading-tight tracking-tighter">
                INTERACTIVE <br />
                <span className="italic text-warm-gray">Experiences</span>
              </h1>
              <p className="mt-6 text-warm-gray text-sm md:text-base max-w-lg leading-relaxed font-light">
                Bring your digital invitations to life with beautiful 3D scenes. Create immersive experiences 
                that capture attention and enhance your design.
              </p>
            </div>

            {/* Right content */}
            <div className="flex-1 relative min-h-[300px] md:min-h-full">
              <SplineScene 
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
            </div>
          </div>
        </Card>
      </div>
    </section>
  )
}
