import { Poppins } from "next/font/google";
import localFont from 'next/font/local'
import "./globals.css";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";


const poppins = Poppins({
 weight:['100','200','300','400','500','600','700','800',],
 subsets:['latin']
})
export const banglaFont = localFont({
  src: '../fonts/mayaboti-normal.ttf', 
 
  subsets:['bengali']
})

export const metadata = {
  title: {
    template: '%s | Food Ghor',
    default: 'Food Ghor', // a default is required when creating a template
  },
  description: "Food Ghor is an online food ordering platform",
}


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} antialiased`}
      >
        <header className="py-2   w-full  fixed top-0 left-1/2 -translate-x-1/2 bg-white z-20"><Navbar/></header>
        <main  className="py-2 md:w-11/12 mx-auto min-h-[calc(100vh-317px)]">

        {children}
        </main>
        <footer className="py-2 md:w-11/12 mx-auto"><Footer/></footer>
      </body>
    </html>
  );
}
