import Container from '../components/Container'

export default function Landing({ onGetStarted }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-warm">
      <Container className="grid min-h-screen grid-cols-1 content-center py-16 text-center lg:grid-cols-[0.9fr_1.1fr] lg:gap-x-[clamp(40px,7vw,104px)] lg:py-[52px] lg:text-left">
        {/* Identity */}
        <section
          aria-labelledby="landing-title"
          className="relative z-[2] mx-auto max-w-[510px] lg:col-start-1 lg:row-start-1 lg:mx-0 lg:self-end"
        >
          <h1 id="landing-title" className="sr-only">Study Buddy</h1>
          <img src="/svg/logo/study-buddy-wordmark.svg" alt="Study Buddy" className="mx-auto h-auto w-[220px] sm:w-[min(340px,72%)] lg:mx-0" />
          <p className="mb-7 mt-[18px] -rotate-2 font-script text-[1.05rem] font-semibold leading-[1.15] text-ink sm:text-[1.25rem] lg:ml-[70px] lg:text-[1.55rem]">
            Find your match<br />Study Better
          </p>
        </section>

        {/* Illustration */}
        <section
          aria-label="Students studying together"
          className="relative -mt-4 min-h-[298px] sm:min-h-[460px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:min-h-[560px]"
        >
          <img
            src="/svg/illustrations/students-at-laptop.svg"
            alt="Two students studying together at a laptop"
            className="absolute left-1/2 top-1/2 z-[2] h-auto w-[293px] -translate-x-1/2 -translate-y-1/2 sm:w-[min(100%,620px)]"
          />
          <img src="/svg/decorative/star-top-left.svg" alt="" aria-hidden="true" className="absolute left-[4%] top-[8%] z-[3] w-9 lg:w-[52px]" />
          <img src="/svg/decorative/heart-small.svg" alt="" aria-hidden="true" className="absolute right-[12%] top-[8%] z-[3] w-[18px] lg:w-7" />
          <img src="/svg/decorative/star-mid-left.svg" alt="" aria-hidden="true" className="absolute left-0 top-[42%] z-[3] w-9 lg:w-[45px]" />
          <img src="/svg/decorative/heart-large.svg" alt="" aria-hidden="true" className="absolute right-[2%] top-[36%] z-[3] w-9 lg:w-[50px]" />
          <img src="/svg/decorative/star-supporting-copy.svg" alt="" aria-hidden="true" className="absolute bottom-[12%] left-[10%] z-[3] w-[26px] lg:w-9" />
          <img src="/svg/decorative/zigzag.svg" alt="" aria-hidden="true" className="absolute bottom-[14%] right-[8%] z-[3] w-[46px] lg:w-16" />
        </section>

        {/* Actions */}
        <section
          aria-label="Get started"
          className="relative z-[2] mx-auto mt-2 max-w-[510px] lg:col-start-1 lg:row-start-2 lg:mx-0 lg:mt-0 lg:self-start"
        >
          <p className="mx-auto mb-6 max-w-[390px] text-[1.08rem] font-semibold leading-[1.55] lg:mx-0 lg:text-[1.28rem]">
            Connect with students<br />who match your study style
          </p>
          <button
            type="button"
            onClick={onGetStarted}
            className="inline-flex min-h-12 min-w-[230px] items-center justify-center gap-3.5 rounded-full bg-primary font-semibold text-white transition-colors hover:bg-[#30265f]"
          >
            Get started
            <svg viewBox="241 662.6357 22.0003 14.7286" aria-hidden="true" className="h-[15px] w-[22px]">
              <use href="/svg/icons/arrow-right.svg#arrow-right" />
            </svg>
          </button>
          <p className="mt-7 text-[0.96rem] font-semibold">
            Already have an account?{' '}
            <button type="button" onClick={onGetStarted} className="text-accent underline-offset-4 hover:underline">
              Log in
            </button>
          </p>
        </section>
      </Container>
    </main>
  )
}
