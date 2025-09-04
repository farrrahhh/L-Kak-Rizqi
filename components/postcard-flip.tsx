"use client"

import { useState } from "react"
import { Heart, ArrowLeft, Sparkles } from "lucide-react"

export default function PostcardFlip() {
  const [isFlipped, setIsFlipped] = useState(false)

  const handleFlip = () => {
    setIsFlipped(!isFlipped)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-100 via-amber-50 to-orange-100 p-4 flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-20 h-20 bg-pink-200/30 rounded-full blur-xl"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-amber-200/40 rounded-full blur-lg"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-orange-200/30 rounded-full blur-xl"></div>
        <div className="absolute bottom-40 right-10 w-12 h-12 bg-rose-200/50 rounded-full blur-md"></div>
        <div className="absolute top-1/2 left-1/4 w-8 h-8 bg-yellow-200/40 rounded-full blur-sm"></div>
        <div className="absolute top-1/3 right-1/3 w-6 h-6 bg-pink-300/30 rounded-full blur-sm"></div>
      </div>

      <div className="absolute top-20 left-1/4 text-amber-300/60">
        <Sparkles className="w-6 h-6 animate-pulse" />
      </div>
      <div className="absolute bottom-32 right-1/4 text-rose-300/60">
        <Sparkles className="w-4 h-4 animate-pulse delay-1000" />
      </div>
      <div className="absolute top-1/2 right-20 text-orange-300/60">
        <Sparkles className="w-5 h-5 animate-pulse delay-500" />
      </div>

      <div className="w-full max-w-sm mx-auto perspective-1000 relative z-10">
        <div
          className={`relative w-full h-[600px] transition-transform duration-700 transform-style-preserve-3d cursor-pointer ${
            isFlipped ? "rotate-y-180" : ""
          }`}
          onClick={handleFlip}
        >
          {/* Front of postcard */}
          <div className="absolute inset-0 w-full h-full backface-hidden rounded-2xl shadow-2xl overflow-hidden bg-white border-4 border-white">
            <div className="relative w-full h-full">
              <img
                src="/images/rizqi-postcard.png"
                alt="Postcard with memories and annotations for Kak Rizqi"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-lg">
                <Heart className="w-5 h-5 text-red-500 fill-current animate-pulse" />
              </div>
              <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
                Tap to read letter
              </div>
            </div>
          </div>

          {/* Back of postcard - Letter content */}
          <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-2xl shadow-2xl bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 p-6 overflow-y-auto border-4 border-white">
            <div className="h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleFlip()
                  }}
                  className="flex items-center gap-2 text-amber-700 hover:text-amber-900 transition-colors font-sans"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span className="text-sm font-medium">Back to postcard</span>
                </button>
                <Heart className="w-5 h-5 text-red-500 fill-current animate-pulse" />
              </div>

              <div className="flex-1 space-y-4">
                <div className="text-center mb-6">
                  <h1 className="text-2xl font-bold text-amber-900 mb-2 font-serif">For Kak Rizqi</h1>
                  <p className="text-sm text-amber-600 italic font-serif">From: mentee terbaik</p>
                  <div className="w-16 h-0.5 bg-amber-400 mx-auto mt-2"></div>
                </div>

                <div className="letter-content text-amber-800 font-serif text-base space-y-4">
                  <p>Halo Kak Rizqi!!!</p>

                  <p>Mentor terbaik di Oppo hwhw</p>

                  <p>
                    Makasih banget buat 3 bulan ini dan maaf juga kalo ada salah kata atau perbuatan wkwk. Thanks juga
                    buat semua nasihat yang kakak kasih. Walau belum semuanya aku implement, tapi aku bakal terus nyoba
                    buat improve diri LOL.
                  </p>

                  <p>
                    Aku juga makasih banget buat insight soal emotional intelligence dkk—itu bener-bener ngaruh ke cara
                    aku mikir. Kakak kasih feedback yang banyak banget, terutama soal komunikasi sama presentasi, dan itu
                    bener-bener bikin aku berkembang. Bahkan hal-hal kecil yang kakak bilang tuh bisa bikin aku ngeh,
                    “Oalahhh dunia kerja tuh kayak gini toh wkwk.”
                  </p>

                  <p>
                    Semangat terus ya kak kerja di Oppo. Aku tahu pasti capek dan kadang nggak masuk akal awokawok.
                    Semoga tetep betah ya… mungkin 10 tahun??? WKWKWK. Tapi doa terbaik buat kakak semoga bisa dapet
                    tempat yang lebih baik dari ini. Aku yakin di manapun nanti, kakak bakal tetep jadi versi terbaik
                    dari diri kakak sendiri.
                  </p>

                  <p>
                    Harapanku sih kita tetep keep in touch, entah itu info random soal Oppo atau update-update lain.
                    Karena jujur jarang banget nemu orang yang bisa se-blak-blakan tapi tetep peduli kayak kakak.
                  </p>

                  <p>
                    Pokoknya sukses terus ya Kak Rizqi! Tetep jadi mentor favorit, tetep lucu dengan jokes bapak-bapak
                    kakak yang udah 21+++ itu. Aku tunggu kabar baik dari kakak ya. Semoga dimudahkan segala urusan,
                    dilancarkan kariernya, dan semoga keluarga yang kakak bimbing juga selalu sakinah, mawaddah,
                    warahmah 🤲
                  </p>

                  <p>JANGAN LUPA DATENG WISUDAKU YAAAA 🎓✨</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center mt-6 text-amber-700 text-sm font-medium font-sans">
          Tap the postcard to flip between front and letter
        </p>
      </div>
    </div>
  )
}
