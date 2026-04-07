export default function HomePage() {
  return (
    <>
      <nav className="bg-white">
        <div className="mx-auto flex w-full max-w-[1130px] items-center justify-between py-[22px]">
          <a href="index.html">
            <img src="/assets/images/logos/logo.svg" alt="logo" />
          </a>
          <ul className="flex w-fit items-center gap-[50px]">
            <li>
              <a href="">Browse</a>
            </li>
            <li>
              <a href="">Popular</a>
            </li>
            <li>
              <a href="">Categories</a>
            </li>
            <li>
              <a href="">Events</a>
            </li>
            <li>
              <a href="view-booking-details.html">My Booking</a>
            </li>
          </ul>
          <a
            href="#"
            className="flex items-center gap-[10px] rounded-full border border-[#000929] px-5 py-3"
          >
            <img src="/assets/images/icons/call.svg" className="h-6 w-6" alt="icon" />
            <span className="font-semibold">Contact Us</span>
          </a>
        </div>
      </nav>
      <header className="flex w-full flex-col">
        <section id="Hero-Banner" className="relative -mb-[93px] flex h-[720px]">
          <div
            id="Hero-Text"
            className="relative z-10 ml-[calc((100%-1130px)/2)] mt-[70px] flex h-fit w-full max-w-[650px] flex-col gap-[30px] rounded-[30px] border border-[#E0DEF7] bg-white p-10"
          >
            <div className="flex w-fit items-center gap-[10px] rounded-full bg-[#000929] px-4 py-2">
              <img src="/assets/images/icons/crown-white.svg" className="h-5 w-5" alt="icon" />
              <span className="font-semibold text-white">
                We’ve won top productivity 500 fortunes
              </span>
            </div>
            <h1 className="text-[50px] font-extrabold leading-[60px]">
              All Great Offices.
              <br />
              Grow Your Business.
            </h1>
            <p className="text-lg leading-8 text-[#000929]">
              Kantor yang tepat dapat memberikan impact pekerjaan menjadi lebih baik dan sehat dalam
              tumbuhkan karir.
            </p>
            <div className="flex items-center gap-5">
              <a
                href="#"
                className="flex items-center gap-3 rounded-full bg-[#0D903A] p-[20px_26px]"
              >
                <img
                  src="/assets/images/icons/slider-horizontal-white.svg"
                  className="h-[30px] w-[30px]"
                  alt="icon"
                />
                <span className="text-xl font-bold leading-[30px] text-[#F7F7FD]">Explore Now</span>
              </a>
              <a
                href="#"
                className="flex items-center gap-3 rounded-full border border-[#000929] bg-white p-[20px_26px]"
              >
                <img
                  src="/assets/images/icons/video-octagon.svg"
                  className="h-[30px] w-[30px]"
                  alt="icon"
                />
                <span className="text-xl font-semibold leading-[30px]">Watch Story</span>
              </a>
            </div>
          </div>
          <div
            id="Hero-Image"
            className="absolute right-0 h-[720px] w-[calc(100%-((100%-1130px)/2)-305px)] overflow-hidden rounded-bl-[40px]"
          >
            <img
              src="/assets/images/backgrounds/banner.webp"
              className="h-full w-full object-cover"
              alt="hero background"
            />
          </div>
        </section>
        <div className="flex flex-col gap-10 bg-[#0D903A] px-[120px] pb-10 pt-[150px]">
          <div className="logo-contianer mx-auto flex h-[38px] max-w-[1130px] flex-wrap items-center justify-center gap-[60px]">
            <img src="/assets/images/logos/TESLA.svg" alt="clients logo" />
            <img src="/assets/images/logos/Libra 2.svg" alt="clients logo" />
            <img src="/assets/images/logos/Binance logo.svg" alt="clients logo" />
            <img src="/assets/images/logos/Facebook 7.svg" alt="clients logo" />
            <img src="/assets/images/logos/Microsoft 6.svg" alt="clients logo" />
          </div>
          <div className="flex justify-center gap-[50px]">
            <div className="flex flex-col gap-[2px] text-center">
              <p className="text-xl leading-[30px] text-[#F7F7FD]">Comfortable Space</p>
              <p className="text-[38px] font-bold leading-[57px] text-white">580M+</p>
            </div>
            <div className="flex flex-col gap-[2px] text-center">
              <p className="text-xl leading-[30px] text-[#F7F7FD]">Startups Succeed</p>
              <p className="text-[38px] font-bold leading-[57px] text-white">98%</p>
            </div>
            <div className="flex flex-col gap-[2px] text-center">
              <p className="text-xl leading-[30px] text-[#F7F7FD]">Countries</p>
              <p className="text-[38px] font-bold leading-[57px] text-white">90+</p>
            </div>
            <div className="flex flex-col gap-[2px] text-center">
              <p className="text-xl leading-[30px] text-[#F7F7FD]">Supportive Events</p>
              <p className="text-[38px] font-bold leading-[57px] text-white">139M+</p>
            </div>
          </div>
        </div>
      </header>
      <section id="Cities" className="mt-[100px] flex flex-col gap-[30px]">
        <div className="mx-auto flex w-full max-w-[1130px] items-center justify-between">
          <h2 className="text-nowrap text-[32px] font-bold leading-[48px]">
            You Can Choose <br />
            Our Favorite Cities
          </h2>
          <a href="#" className="rounded-full rounded-full bg-white px-5 py-3 font-bold">
            Explore All City
          </a>
        </div>
        <div className="swiper w-full">
          <div className="swiper-wrapper">
            <div className="swiper-slide !w-fit first-of-type:pl-[calc((100%-1130px-60px)/2)] last-of-type:pr-[calc((100%-1130px-60px)/2)]">
              <a href="city-details.html" className="card">
                <div className="relative flex h-[300px] w-[230px] shrink-0 overflow-hidden rounded-[20px]">
                  <div className="relative z-10 flex h-full w-full flex-col justify-end gap-[2px] bg-[linear-gradient(180deg,_rgba(0,0,0,0)_49.87%,_rgba(0,0,0,0.8)_100%)] p-5">
                    <h3 className="text-xl font-bold leading-[30px] text-white">Jakarta Pusat</h3>
                    <p className="text-white">189 Offices</p>
                  </div>
                  <img
                    src="/assets/images/thumbnails/thumbnails-2.png"
                    className="absolute h-full w-full object-cover"
                    alt="thumbnails"
                  />
                </div>
              </a>
            </div>
            <div className="swiper-slide !w-fit first-of-type:pl-[calc((100%-1130px-60px)/2)] last-of-type:pr-[calc((100%-1130px-60px)/2)]">
              <a href="city-details.html" className="card">
                <div className="relative flex h-[300px] w-[230px] shrink-0 overflow-hidden rounded-[20px]">
                  <div className="relative z-10 flex h-full w-full flex-col justify-end gap-[2px] bg-[linear-gradient(180deg,_rgba(0,0,0,0)_49.87%,_rgba(0,0,0,0.8)_100%)] p-5">
                    <h3 className="text-xl font-bold leading-[30px] text-white">Jakarta Pusat</h3>
                    <p className="text-white">189 Offices</p>
                  </div>
                  <img
                    src="/assets/images/thumbnails/thumbnails-1.png"
                    className="absolute h-full w-full object-cover"
                    alt="thumbnails"
                  />
                </div>
              </a>
            </div>
            <div className="swiper-slide !w-fit first-of-type:pl-[calc((100%-1130px-60px)/2)] last-of-type:pr-[calc((100%-1130px-60px)/2)]">
              <a href="city-details.html" className="card">
                <div className="relative flex h-[300px] w-[230px] shrink-0 overflow-hidden rounded-[20px]">
                  <div className="relative z-10 flex h-full w-full flex-col justify-end gap-[2px] bg-[linear-gradient(180deg,_rgba(0,0,0,0)_49.87%,_rgba(0,0,0,0.8)_100%)] p-5">
                    <h3 className="text-xl font-bold leading-[30px] text-white">Bandung Utara</h3>
                    <p className="text-white">189 Offices</p>
                  </div>
                  <img
                    src="/assets/images/thumbnails/thumbnails-3.png"
                    className="absolute h-full w-full object-cover"
                    alt="thumbnails"
                  />
                </div>
              </a>
            </div>
            <div className="swiper-slide !w-fit first-of-type:pl-[calc((100%-1130px-60px)/2)] last-of-type:pr-[calc((100%-1130px-60px)/2)]">
              <a href="city-details.html" className="card">
                <div className="relative flex h-[300px] w-[230px] shrink-0 overflow-hidden rounded-[20px]">
                  <div className="relative z-10 flex h-full w-full flex-col justify-end gap-[2px] bg-[linear-gradient(180deg,_rgba(0,0,0,0)_49.87%,_rgba(0,0,0,0.8)_100%)] p-5">
                    <h3 className="text-xl font-bold leading-[30px] text-white">Jakarta Pusat</h3>
                    <p className="text-white">189 Offices</p>
                  </div>
                  <img
                    src="/assets/images/thumbnails/thumbnails-4.png"
                    className="absolute h-full w-full object-cover"
                    alt="thumbnails"
                  />
                </div>
              </a>
            </div>
            <div className="swiper-slide !w-fit first-of-type:pl-[calc((100%-1130px-60px)/2)] last-of-type:pr-[calc((100%-1130px-60px)/2)]">
              <a href="city-details.html" className="card">
                <div className="relative flex h-[300px] w-[230px] shrink-0 overflow-hidden rounded-[20px]">
                  <div className="relative z-10 flex h-full w-full flex-col justify-end gap-[2px] bg-[linear-gradient(180deg,_rgba(0,0,0,0)_49.87%,_rgba(0,0,0,0.8)_100%)] p-5">
                    <h3 className="text-xl font-bold leading-[30px] text-white">Bandung Utara</h3>
                    <p className="text-white">189 Offices</p>
                  </div>
                  <img
                    src="/assets/images/thumbnails/thumbnails-5.png"
                    className="absolute h-full w-full object-cover"
                    alt="thumbnails"
                  />
                </div>
              </a>
            </div>
            <div className="swiper-slide !w-fit first-of-type:pl-[calc((100%-1130px-60px)/2)] last-of-type:pr-[calc((100%-1130px-60px)/2)]">
              <a href="city-details.html" className="card">
                <div className="relative flex h-[300px] w-[230px] shrink-0 overflow-hidden rounded-[20px]">
                  <div className="relative z-10 flex h-full w-full flex-col justify-end gap-[2px] bg-[linear-gradient(180deg,_rgba(0,0,0,0)_49.87%,_rgba(0,0,0,0.8)_100%)] p-5">
                    <h3 className="text-xl font-bold leading-[30px] text-white">Jakarta Pusat</h3>
                    <p className="text-white">189 Offices</p>
                  </div>
                  <img
                    src="/assets/images/thumbnails/thumbnails-6.png"
                    className="absolute h-full w-full object-cover"
                    alt="thumbnails"
                  />
                </div>
              </a>
            </div>
            <div className="swiper-slide !w-fit first-of-type:pl-[calc((100%-1130px-60px)/2)] last-of-type:pr-[calc((100%-1130px-60px)/2)]">
              <a href="city-details.html" className="card">
                <div className="relative flex h-[300px] w-[230px] shrink-0 overflow-hidden rounded-[20px]">
                  <div className="relative z-10 flex h-full w-full flex-col justify-end gap-[2px] bg-[linear-gradient(180deg,_rgba(0,0,0,0)_49.87%,_rgba(0,0,0,0.8)_100%)] p-5">
                    <h3 className="text-xl font-bold leading-[30px] text-white">Bandung Utara</h3>
                    <p className="text-white">189 Offices</p>
                  </div>
                  <img
                    src="/assets/images/thumbnails/thumbnails-7.png"
                    className="absolute h-full w-full object-cover"
                    alt="thumbnails"
                  />
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section
        id="Benefits"
        className="mx-auto mt-[100px] flex w-[1015px] items-center justify-center gap-[100px]"
      >
        <h2 className="text-nowrap text-[32px] font-bold leading-[48px]">
          We Might Good <br />
          For Your Business
        </h2>
        <div className="grid grid-cols-2 gap-[30px]">
          <div className="flex items-center gap-4">
            <div className="flex h-[70px] w-[70px] shrink-0 items-center justify-center overflow-hidden rounded-[23px] bg-white">
              <img
                src="/assets/images/icons/security-user.svg"
                className="h-[34px] w-[34px]"
                alt="icon"
              />
            </div>
            <div className="flex flex-col gap-[5px]">
              <p className="text-lg font-bold leading-[27px]">Privacy-First Design</p>
              <p className="text-sm leading-[24px]">
                Lorem available without even higher tax that cost much
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-[70px] w-[70px] shrink-0 items-center justify-center overflow-hidden rounded-[23px] bg-white">
              <img src="/assets/images/icons/group.svg" className="h-[34px] w-[34px]" alt="icon" />
            </div>
            <div className="flex flex-col gap-[5px]">
              <p className="text-lg font-bold leading-[27px]">Easy Move Access</p>
              <p className="text-sm leading-[24px]">
                Lorem available without even higher tax that cost much
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-[70px] w-[70px] shrink-0 items-center justify-center overflow-hidden rounded-[23px] bg-white">
              <img src="/assets/images/icons/3dcube.svg" className="h-[34px] w-[34px]" alt="icon" />
            </div>
            <div className="flex flex-col gap-[5px]">
              <p className="text-lg font-bold leading-[27px]">Flexibility Spaces</p>
              <p className="text-sm leading-[24px]">
                Lorem available without even higher tax that cost much
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-[70px] w-[70px] shrink-0 items-center justify-center overflow-hidden rounded-[23px] bg-white">
              <img src="/assets/images/icons/cup.svg" className="h-[34px] w-[34px]" alt="icon" />
            </div>
            <div className="flex flex-col gap-[5px]">
              <p className="text-lg font-bold leading-[27px]">Top-Rated Office</p>
              <p className="text-sm leading-[24px]">
                Lorem available without even higher tax that cost much
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-[70px] w-[70px] shrink-0 items-center justify-center overflow-hidden rounded-[23px] bg-white">
              <img src="/assets/images/icons/coffee.svg" className="h-[34px] w-[34px]" alt="icon" />
            </div>
            <div className="flex flex-col gap-[5px]">
              <p className="text-lg font-bold leading-[27px]">Extra Snacks Available</p>
              <p className="text-sm leading-[24px]">
                Lorem available without even higher tax that cost much
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex h-[70px] w-[70px] shrink-0 items-center justify-center overflow-hidden rounded-[23px] bg-white">
              <img
                src="/assets/images/icons/home-trend-up.svg"
                className="h-[34px] w-[34px]"
                alt="icon"
              />
            </div>
            <div className="flex flex-col gap-[5px]">
              <p className="text-lg font-bold leading-[27px]">Sustain for Business</p>
              <p className="text-sm leading-[24px]">
                Lorem available without even higher tax that cost much
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="Fresh-Space"
        className="mx-auto mb-[120px] mt-[100px] flex w-full max-w-[1130px] flex-col gap-[30px]"
      >
        <h2 className="text-nowrap text-center text-[32px] font-bold leading-[48px]">
          Browse Our Fresh Space.
          <br />
          For Your Better Productivity.
        </h2>
        <div className="grid grid-cols-3 gap-[30px]">
          <a href="details.html" className="card">
            <div className="flex flex-col overflow-hidden rounded-[20px] border border-[#E0DEF7] bg-white">
              <div className="thumbnail-container relative h-[200px] w-full">
                <p className="absolute left-5 top-5 w-fit rounded-full bg-[#0D903A] p-[6px_16px] text-sm font-bold leading-[21px] text-[#F7F7FD]">
                  Popular
                </p>
                <img
                  src="/assets/images/thumbnails/thumbnails-1.png"
                  className="h-full w-full object-cover"
                  alt="thumbnails"
                />
              </div>
              <div className="card-detail-container flex flex-col gap-4 p-5 pb-[30px]">
                <h3 className="line-clamp-2 h-[72px] text-[22px] font-bold leading-[36px]">
                  Angga Park Central Master Silicon Valley Star Class
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-semibold leading-[30px]">Rp 18.560.000</p>
                  <div className="flex items-center justify-end gap-[6px]">
                    <p className="font-semibold">20 days</p>
                    <img src="/assets/images/icons/clock.svg" className="h-6 w-6" alt="icon" />
                  </div>
                </div>
                <hr className="border-[#F6F5FD]" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-end gap-[6px]">
                    <img src="/assets/images/icons/location.svg" className="h-6 w-6" alt="icon" />
                    <p className="font-semibold">Jakarta Pusat</p>
                  </div>
                  <div className="flex items-center justify-end gap-[6px]">
                    <p className="font-semibold">4.5/5</p>
                    <img src="/assets/images/icons/Star 1.svg" className="h-6 w-6" alt="icon" />
                  </div>
                </div>
                <hr className="border-[#F6F5FD]" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-end gap-[6px]">
                    <img src="/assets/images/icons/wifi.svg" className="h-6 w-6" alt="icon" />
                    <p className="font-semibold">Fast-Connection</p>
                  </div>
                  <div className="flex items-center justify-end gap-[6px]">
                    <img
                      src="/assets/images/icons/security-user.svg"
                      className="h-6 w-6"
                      alt="icon"
                    />
                    <p className="font-semibold">Secure 100%</p>
                  </div>
                </div>
              </div>
            </div>
          </a>
          <a href="details-fully-booked.html" className="card">
            <div className="flex flex-col overflow-hidden rounded-[20px] border border-[#E0DEF7] bg-white">
              <div className="thumbnail-container relative h-[200px] w-full">
                <p className="absolute left-5 top-5 w-fit rounded-full bg-[#0D903A] p-[6px_16px] text-sm font-bold leading-[21px] text-[#F7F7FD]">
                  Popular
                </p>
                <img
                  src="/assets/images/thumbnails/thumbnails-3.png"
                  className="h-full w-full object-cover"
                  alt="thumbnails"
                />
              </div>
              <div className="card-detail-container flex flex-col gap-4 p-5 pb-[30px]">
                <h3 className="line-clamp-2 h-[72px] text-[22px] font-bold leading-[36px]">
                  Masayoshi Future Space
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-semibold leading-[30px]">Rp 18.560.000</p>
                  <div className="flex items-center justify-end gap-[6px]">
                    <p className="font-semibold">20 days</p>
                    <img src="/assets/images/icons/clock.svg" className="h-6 w-6" alt="icon" />
                  </div>
                </div>
                <hr className="border-[#F6F5FD]" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-end gap-[6px]">
                    <img src="/assets/images/icons/location.svg" className="h-6 w-6" alt="icon" />
                    <p className="font-semibold">Jakarta Pusat</p>
                  </div>
                  <div className="flex items-center justify-end gap-[6px]">
                    <p className="font-semibold">4.5/5</p>
                    <img src="/assets/images/icons/Star 1.svg" className="h-6 w-6" alt="icon" />
                  </div>
                </div>
                <hr className="border-[#F6F5FD]" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-end gap-[6px]">
                    <img src="/assets/images/icons/wifi.svg" className="h-6 w-6" alt="icon" />
                    <p className="font-semibold">Fast-Connection</p>
                  </div>
                  <div className="flex items-center justify-end gap-[6px]">
                    <img
                      src="/assets/images/icons/security-user.svg"
                      className="h-6 w-6"
                      alt="icon"
                    />
                    <p className="font-semibold">Secure 100%</p>
                  </div>
                </div>
              </div>
            </div>
          </a>
          <a href="details-closed.html" className="card">
            <div className="flex flex-col overflow-hidden rounded-[20px] border border-[#E0DEF7] bg-white">
              <div className="thumbnail-container relative h-[200px] w-full">
                <p className="absolute left-5 top-5 w-fit rounded-full bg-[#0D903A] p-[6px_16px] text-sm font-bold leading-[21px] text-[#F7F7FD]">
                  Popular
                </p>
                <img
                  src="/assets/images/thumbnails/thumbnails-4.png"
                  className="h-full w-full object-cover"
                  alt="thumbnails"
                />
              </div>
              <div className="card-detail-container flex flex-col gap-4 p-5 pb-[30px]">
                <h3 className="line-clamp-2 h-[72px] text-[22px] font-bold leading-[36px]">
                  Angga Park Central Master Silicon Valley Star Class
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-semibold leading-[30px]">Rp 18.560.000</p>
                  <div className="flex items-center justify-end gap-[6px]">
                    <p className="font-semibold">20 days</p>
                    <img src="/assets/images/icons/clock.svg" className="h-6 w-6" alt="icon" />
                  </div>
                </div>
                <hr className="border-[#F6F5FD]" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-end gap-[6px]">
                    <img src="/assets/images/icons/location.svg" className="h-6 w-6" alt="icon" />
                    <p className="font-semibold">Jakarta Pusat</p>
                  </div>
                  <div className="flex items-center justify-end gap-[6px]">
                    <p className="font-semibold">4.5/5</p>
                    <img src="/assets/images/icons/Star 1.svg" className="h-6 w-6" alt="icon" />
                  </div>
                </div>
                <hr className="border-[#F6F5FD]" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-end gap-[6px]">
                    <img src="/assets/images/icons/wifi.svg" className="h-6 w-6" alt="icon" />
                    <p className="font-semibold">Fast-Connection</p>
                  </div>
                  <div className="flex items-center justify-end gap-[6px]">
                    <img
                      src="/assets/images/icons/security-user.svg"
                      className="h-6 w-6"
                      alt="icon"
                    />
                    <p className="font-semibold">Secure 100%</p>
                  </div>
                </div>
              </div>
            </div>
          </a>
          <a href="details.html" className="card">
            <div className="flex flex-col overflow-hidden rounded-[20px] border border-[#E0DEF7] bg-white">
              <div className="thumbnail-container relative h-[200px] w-full">
                <p className="absolute left-5 top-5 w-fit rounded-full bg-[#0D903A] p-[6px_16px] text-sm font-bold leading-[21px] text-[#F7F7FD]">
                  Popular
                </p>
                <img
                  src="/assets/images/thumbnails/thumbnails-5.png"
                  className="h-full w-full object-cover"
                  alt="thumbnails"
                />
              </div>
              <div className="card-detail-container flex flex-col gap-4 p-5 pb-[30px]">
                <h3 className="line-clamp-2 h-[72px] text-[22px] font-bold leading-[36px]">
                  Angga Park Central Master Silicon Valley Star Class
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-semibold leading-[30px]">Rp 18.560.000</p>
                  <div className="flex items-center justify-end gap-[6px]">
                    <p className="font-semibold">20 days</p>
                    <img src="/assets/images/icons/clock.svg" className="h-6 w-6" alt="icon" />
                  </div>
                </div>
                <hr className="border-[#F6F5FD]" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-end gap-[6px]">
                    <img src="/assets/images/icons/location.svg" className="h-6 w-6" alt="icon" />
                    <p className="font-semibold">Jakarta Pusat</p>
                  </div>
                  <div className="flex items-center justify-end gap-[6px]">
                    <p className="font-semibold">4.5/5</p>
                    <img src="/assets/images/icons/Star 1.svg" className="h-6 w-6" alt="icon" />
                  </div>
                </div>
                <hr className="border-[#F6F5FD]" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-end gap-[6px]">
                    <img src="/assets/images/icons/wifi.svg" className="h-6 w-6" alt="icon" />
                    <p className="font-semibold">Fast-Connection</p>
                  </div>
                  <div className="flex items-center justify-end gap-[6px]">
                    <img
                      src="/assets/images/icons/security-user.svg"
                      className="h-6 w-6"
                      alt="icon"
                    />
                    <p className="font-semibold">Secure 100%</p>
                  </div>
                </div>
              </div>
            </div>
          </a>
          <a href="details-closed.html" className="card">
            <div className="flex flex-col overflow-hidden rounded-[20px] border border-[#E0DEF7] bg-white">
              <div className="thumbnail-container relative h-[200px] w-full">
                <p className="absolute left-5 top-5 w-fit rounded-full bg-[#0D903A] p-[6px_16px] text-sm font-bold leading-[21px] text-[#F7F7FD]">
                  Popular
                </p>
                <img
                  src="/assets/images/thumbnails/thumbnails-6.png"
                  className="h-full w-full object-cover"
                  alt="thumbnails"
                />
              </div>
              <div className="card-detail-container flex flex-col gap-4 p-5 pb-[30px]">
                <h3 className="line-clamp-2 h-[72px] text-[22px] font-bold leading-[36px]">
                  Masayoshi Future Space
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-semibold leading-[30px]">Rp 18.560.000</p>
                  <div className="flex items-center justify-end gap-[6px]">
                    <p className="font-semibold">20 days</p>
                    <img src="/assets/images/icons/clock.svg" className="h-6 w-6" alt="icon" />
                  </div>
                </div>
                <hr className="border-[#F6F5FD]" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-end gap-[6px]">
                    <img src="/assets/images/icons/location.svg" className="h-6 w-6" alt="icon" />
                    <p className="font-semibold">Jakarta Pusat</p>
                  </div>
                  <div className="flex items-center justify-end gap-[6px]">
                    <p className="font-semibold">4.5/5</p>
                    <img src="/assets/images/icons/Star 1.svg" className="h-6 w-6" alt="icon" />
                  </div>
                </div>
                <hr className="border-[#F6F5FD]" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-end gap-[6px]">
                    <img src="/assets/images/icons/wifi.svg" className="h-6 w-6" alt="icon" />
                    <p className="font-semibold">Fast-Connection</p>
                  </div>
                  <div className="flex items-center justify-end gap-[6px]">
                    <img
                      src="/assets/images/icons/security-user.svg"
                      className="h-6 w-6"
                      alt="icon"
                    />
                    <p className="font-semibold">Secure 100%</p>
                  </div>
                </div>
              </div>
            </div>
          </a>
          <a href="details-fully-booked.html" className="card">
            <div className="flex flex-col overflow-hidden rounded-[20px] border border-[#E0DEF7] bg-white">
              <div className="thumbnail-container relative h-[200px] w-full">
                <p className="absolute left-5 top-5 w-fit rounded-full bg-[#0D903A] p-[6px_16px] text-sm font-bold leading-[21px] text-[#F7F7FD]">
                  Popular
                </p>
                <img
                  src="/assets/images/thumbnails/thumbnails-2.png"
                  className="h-full w-full object-cover"
                  alt="thumbnails"
                />
              </div>
              <div className="card-detail-container flex flex-col gap-4 p-5 pb-[30px]">
                <h3 className="line-clamp-2 h-[72px] text-[22px] font-bold leading-[36px]">
                  Angga Park Central Master Silicon Valley Star Class
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-xl font-semibold leading-[30px]">Rp 18.560.000</p>
                  <div className="flex items-center justify-end gap-[6px]">
                    <p className="font-semibold">20 days</p>
                    <img src="/assets/images/icons/clock.svg" className="h-6 w-6" alt="icon" />
                  </div>
                </div>
                <hr className="border-[#F6F5FD]" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-end gap-[6px]">
                    <img src="/assets/images/icons/location.svg" className="h-6 w-6" alt="icon" />
                    <p className="font-semibold">Jakarta Pusat</p>
                  </div>
                  <div className="flex items-center justify-end gap-[6px]">
                    <p className="font-semibold">4.5/5</p>
                    <img src="/assets/images/icons/Star 1.svg" className="h-6 w-6" alt="icon" />
                  </div>
                </div>
                <hr className="border-[#F6F5FD]" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center justify-end gap-[6px]">
                    <img src="/assets/images/icons/wifi.svg" className="h-6 w-6" alt="icon" />
                    <p className="font-semibold">Fast-Connection</p>
                  </div>
                  <div className="flex items-center justify-end gap-[6px]">
                    <img
                      src="/assets/images/icons/security-user.svg"
                      className="h-6 w-6"
                      alt="icon"
                    />
                    <p className="font-semibold">Secure 100%</p>
                  </div>
                </div>
              </div>
            </div>
          </a>
        </div>
      </section>
    </>
  );
}
