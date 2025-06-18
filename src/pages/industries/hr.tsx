import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/Footer";
import MeetingForm from "@/components/common/MeetingForm";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, BarChart3, Lightbulb, Users } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const HumanResourceAnalytics = () => {
  const [isMeetingFormOpen, setIsMeetingFormOpen] = useState(false);

  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-grow pt-20">
        {/* Hero Section */}
        <section className="pt-20 pb-16 bg-gradient-to-b from-repoz-light-blue to-white">
          <div className="main-container">
            <div className="max-w-8xl mx-auto text-center">
              <motion.span
                {...fadeIn}
                className="inline-block bg-repoz-blue bg-opacity-10 text-repoz-blue text-sm font-medium px-4 py-1.5 rounded-full mb-4"
              >
                Human Resource Analytics
              </motion.span>
              <motion.h1
                {...fadeIn}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-7xl lg:text-7xl font-bold text-gray-900 leading-tight mb-6 "
              >
                Empower your workforce with <span className="text-blue-600">HR Analytics</span>
              </motion.h1>
              <motion.p
                {...fadeIn}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-600 mb-8"
              >
                Transform your HR data into actionable insights to optimize talent acquisition, improve employee engagement, enhance performance management, and drive organizational success.
              </motion.p>
              <motion.div
                {...fadeIn}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row justify-center gap-4"
              >
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-[#007BFF] to-[#66B2FF]
                            hover:from-[#0056b3] hover:to-[#007BFF]
                            transition-all text-white font-medium
                            shadow-[0px_4px_30px_rgba(10,122,254,1.0)]
                            rounded-full px-6 py-3"
                >
                  <Link to="/contact">Discuss Your HR Analytics Needs</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-repoz-blue text-repoz-blue hover:bg-repoz-light-blue transition-all duration-300 rounded-full px-6 py-3"
                >
                  <Link  to="/Contact">
                    Explore HR Analytics Insights
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Solutions - Human Resource Analytics */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Our HR analytics solutions</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore our comprehensive suite of HR analytics solutions designed to empower your human resource strategies and decisions.
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="glass-card rounded-xl overflow-hidden"
            >
              <div className="grid md:grid-cols-2 gap-0">
                <div className="p-8 md:p-10">
                  <h3 className="text-2xl font-semibold mb-4 text-repoz-soft-black">Talent acquisition and recruitment analytics</h3>
                  <p className="text-gray-600 mb-6">
                    Optimize your hiring process by analyzing recruitment data to identify top talent, reduce time-to-hire, and improve the quality of your hires.
                  </p>

                  <div className="space-y-3 mb-6">
                    {[
                      "Sourcing Channel Effectiveness",
                      "Candidate Pipeline Analysis",
                      "Time-to-Hire Optimization",
                      "Cost-per-Hire Reduction",
                      "Predictive Analytics for Candidate Success",
                      "Diversity and Inclusion Metrics",
                    ].map((feature, index) => (
                      <div key={index} className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-repoz-blue flex-shrink-0 mt-0.5 mr-3" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-repoz-light-blue h-full flex items-center justify-center p-8">
                  <div className="w-full h-64 bg-white rounded-lg shadow-sm flex items-center justify-center">
                    <img src="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxMSEhUSExMWFhUXGBgaFxcXFxgXHRgYHx0YGBodGBgYHSggGRslGxcYITEiJSkrLi4uGB8zODMtNygtLisBCgoKDg0OGxAQGy0lICYtLS0tLS0tLS0tLS0wLS0tLS0vLy0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAKgBLAMBIgACEQEDEQH/xAAcAAACAgMBAQAAAAAAAAAAAAAEBQMGAAIHAQj/xABIEAACAQIEAwUDCgMGBAUFAAABAhEAAwQSITEFQVEGEyJhcYGRoQcUMkJScrHB0fAjYuEkQ4KSwvEVM3OiFmOys+I0g5PD0v/EABoBAAIDAQEAAAAAAAAAAAAAAAIDAAEEBQb/xAAxEQACAgECBAMGBgMBAAAAAAAAAQIRAyExBBITQVFhcRQiMoHh8CMzkaGx0RVCwYL/2gAMAwEAAhEDEQA/AOXrbkTWxwk0PwjEeLIdjt+lN7nhOtFVjEzfgjd4jYR2CsGzWnP1W8/5TsfZQmItvaL95Geckj3mPhWmJGV1ce39/H2UXxeLozHcwfbEH4g0V3HzRaVS9QHhK/xVq02bQXWq7wtIvL7asV4yD0pUdjQjSZaKlwwgXrnnA9Bp+VDYW4A3oCfdrRjLlwonc6++qaGpijhx8Tv9lSfafCPiadcEclwB11pFaOWyx+24HsEsfjlp52fPlA69azxWqHN6Fr4txt8PaVkVWzPBzTpoTpBHSla9r8QQPDaH+Fvzard2NFm9dNt0S5AOjqGAMToG5wfjVrThSAaWFB5ZbNkfrR5MLk7TMrywg6cbOaDtjiz/AHij0VPzqS32jxjaC4x9FX8lrqK4YjYMPZaX8FpiG8j8P1oehJ/7Mr2rGtsa+/kcqTiOOOkXj91GP4LUuTHv9XEf5bg/GupA0MzuCAWQE/yn9aF8Le8mT2xLaCOarwrHt/dXfaY/E1sezuMgs1uANSWdBA6k5tBXUR50LabMWRiWGoIZIB5Eba/nQf4/G92/v5F/5DJ2S+/mc2w+HuYfEYfPHjKlSrBgVJiQV0iDVscKbgcOsac6U9vECYjB5QAAYAGgADJAA5DWjMTa/tAUAZSV0900uGNY3KC2tfwHkm8kYze7T/kJFsd7nzpE/aE1Wu2ujIZGufYz9mnfd/2jLHhnb2TVY7aGLijkM8ekiq4j8p+pfCr8WPoH9jTKH/qj4LNN+JYG494MoGXw6yOW9IuxqBkg7G9r/wDjo7FX8uL7gKpUlBruJifxo8FdJX4kzp9aVeAd2iwNy46lFkAeW8152gwdx7VpEUkjeBtpH60Bx253V9bSAAFQZJjUkj8hWnaWw1gp3bMSQ0gseUbRyp8q95iIp+6v0D7+DcYAWsrFiNVAM6vmOgqHgGDa3YxBKMpYtCwQYy6AD2xpQfF0uWcNbvLcuF3yyuYwJUsYj0rXC3b3zM4prrggmElvtZd59atPXbsU17u+7Oacfb+03AdMhgA8oABGvmK37LWy1/vDGW0C7bGdCsb+c+innFBcacviLxMy1xjrruSfzr3huIyZOhxFrN55fEJ8sxBI8qmPSSY/JrCj3ibqZP1pP+bWQI3Ghiq9k3onEu0nNMjmdyeZPXnWWllfZTHq7A2RnAMHmbMzZUX6R5kdFHM7eQn2Fni2LRkQqgMAQd99TzbrS/gWIyMZmNdBTjh+NW1LZiUiVWJk7QeQaJGvLWm4qS03M+a712FOOstbJVgQRuOnPlSfHNp6064neR2zBWUsTIn3AaaaUi4kfHHTr1opPQStwQ15Xpr0CgLZh3qx8PxYvrlbS4B7/OkmPwhtt1U7HqKHtXSrBlMEbUV0y0x/irZAg1mHuSsHkP3+NF2L4vWweukdDzH6eVKrsof3z0qPQYtRhwhgbjHoNKOxOJJ0pZwME5mqd3ltN6HsOQbb8NtjzML79/gDTm9aN20qKcqwJY8/QUj+wh6lj+A/P308sNoByGtRIYmIeJ+Hu0HIMfeY/wBFMuBIztAPsGnxpHj7/eXmy9YHoP2asHAMK9s5joSNB08zSErkNvQ6F2JC2sVaSZZg0+XhaPeaP+UjtbicFesJZKBXUlsyyZDRvO0GqtgrndMlyZYOrDXUmRV+7X9jrfEjZum8yBFMZVBzBspB122+NalS3MGda2NOPY7urWdAhbMJkTEz+le4TjNvulZmTvCmYopUMYEmFmdhWXOBWCpUW8hYgsyKFZiJOpjXUn31NZwNpUyBZAUgscuaDO7DXrQT/LajuYYRyLiXKT9ylp53/RJwriIvpnAIgxB/fnU95oIEEzzEabDWf3pUPDsNbtgrbECZO5123PpRTeyaVhWRY11a5u9bGvJy8z5NjaKHtu2aCsLyOYyfZFbO8aAgnoB/XSonxaqQDuSABoNTpt+dMclFWwUm9ilfKucvzV+jP/oP5UVjy3zpSCIlPy50L8sI/s9hul0j3ox/KiMRretNyItn8Kx5F779Ym2L/Dj/AOv+GG63zuI+tE+UVVu2V6bvPQuPiKtZB+d+Wb8qqHbU/wAUer/iKTnvkfqN4VrqL0GfYV/CP+sf/aojEMx4iDGzqJ8oAoXsEPCv/Wb/ANqj7azjz/1D8B/Sjxflx9Ssr/Fk/Ig7SXScYoA+j3Yn1g7e2pe29wm4i8gs+8n9K04mubHD79v8FqPta04gL/Kg+JP50cnpL1FrePoGdsbxWzZTTXX3AD86g4rfycMtiPplR/3Fvyrfts8NbAMQj/GB+VCdrTlwmFT7p9yf/Km/7yFL4Y+pzLirjvLrDqo9sCfiPjS+9cUWShPjzBwIOuhB8hy361PxhTbuXA0jM+bXmCAw9nipJeeZPXT9+6otDRuhgLneWs7CWkiftBQJY+fiUTzih8I+keta4dptfdcj2OBHxQ++tUMGd43/AHzpyQmTPcIctxhRdh40P0d/RogMB+528xnDsIbtxsiF2yyAOQG+nPlXikHby/OmYoaszZp3SN8RZMZoBUzB1M8yx6AdPUdKrNxpJNWfG4i2mHcBYuMApJaSZMkgRoI5eQqrNVz3oGO1nlbmvLYrxjQkG1hjBs3hH2SeR8j0pbi8OUaDVm4tgzcWQC0mVYax+lKGRiO7uCGA0mNRtuKOSotA/Ccd3bQfoNo3l0YeYprxaz4c1V64kGKecOxk4a6G1KLA8wdF9xoVtQaYRwExaY9amwlnM3nNDcMtnuJGuuvlRNvFZVZtjsPU6f1qhyYRYfPdY8pj2DSi+J43IhjciBQPDtFpbxbGZ2AHL4mhbpDEzXDgTM6irnwvjZYZXXN0IG9UbDv4hJA1q+rYLWwbRBSNMv5+dDjT7BtjTC2izpJClmVUB3liF0HXWNdpmuvYjEjDpbtySQEWNpAKoTJB67VwjDYhkdWYeJCGHqNR8RXTuIdvOFXWB+cOxUbJaudVbcpG6imKS7mLjY5nCsW5Z34wgQNLHScogHafEdpjpUR4iHtXAPA6KxEHTdwI6nwzVOu9t+GKIy4h+WyjkRzYcjQ7fKRghOXCXD951HU8i32j76nUxIwLhePm9aqq+uxd+AYli7ITp4m9ufXX2itMTxFhdIgQGykdfFvPImRrVIHyp201t4RFP3yT8EHTrQd75V7/ANSxZHmVZv8AUKzcXeSuSXKb+A4XJhhy5FfzL+/E7jEZQQJUwAeqHU89GrMYXvG22RpCqG8JGsoTHlqfca5rd+VDGnbIv3bQ/wBRNL8V8oePaP7Sw8gtofgtc+WDmTU5t35fU6MYyTTjFKvP6F++VC2f+GWZEFbluR08DLXtpbr/ADZ0UlDbsSRBGwzee1c6v3eJ4wZX+c3UJBhg2XyMaD2113s7bZMLYVwVZbaBgdwQADW6EU9O1L9jNk9yO6u3+4sYXvnv0T3eb6WUx9H7XrVW7U4LEXLpIsuVDPBCk6T8dqtfa3j7YPumCB1csrAkqZ8JWDB/m5UpTt3bInuXn7y0ORY2nGToZghn0yQjfY17C2mUKGVlPe3DDAg/8sDY0Tw/GlseUgRnueumb9KM4L2iF64yd04OXMAsuY5kwNBt6zVhtQwzDX9/CixRi4rld0xfEc8ZvnVNoqX/ABAnH91H95Ez0E7R5V7xvGFcYiFZzsgBn0BkR1mrX3CzmyrPWBPvrS5g7bMHNtCw2YqCRzEGJoniv9bErJr8qKn2w4otu+EKFvAu0cy3WhvlCuhTZB2RGP8A6QB8Iq3YvhNi62e5bVm08RGum2oqjfKbhu9NwAmUsqeUaMz6n0H4UXKk2/EuMraXgcs43iWuPmcyfwA0AHkBpSq6dBROJvlgJ3GlB3TUNF6BXC3EsrGFcZSd45q0c4IHsLdaN+auZSBK6x1BG69VMA0Bw4TPrVjw1nPYJzhXRgFkCCDJyluh8WnX4PhF8plyTqQn4NxO5h74a3E6rrqCCR5j8eVHYjCFRn5nMW1AggkmDOu9IscSHkiGnUREH05VKMWWULOkyR57TRw0YqepBxO7MD2/v40uNE45vEfLShqGWrItiRfo1FUtwQAKiqiFtwF2UMFVg7mYn2bnyFBY3hzPmuWzduFf5NI6AAaeVNDireHUKBmfl5U14NetWkZ7twB7hzNGp8hTqT0ZZQsek6wQeYIgj2GtMFchLw6oPgy1fOLYfCYmArOrnRcoEMTygn9KUYjsM1tZbEIGOmUqfyJPwoHB9iyPhLFbKkDcfuaE4jfzMqgQBqR5n+n41YsDwZwioLlmQIksyj18ailx7K4trpy907EyMtwNPoIzH3VTi6GJi/FYzImUbmmvY7ss+LaWAy6EkzCg6jNBBZiNQoI01JggMZa+TzElkN7ulBIDlrgECdcoEsTHKBXV8FwwWMAyWVFy61tmBOmZ2GaBGqjZRzAA6UptXuG26F+A7KYZAEcMeU5jbH+W1lA91Q43snklsM7K4+rcYuG/+4QXB+9nHlRdriHcOty0LF1Qjtc7tEs5bceBXKyAC0nxRqh2E0wxXaVYUnDqSdYVnnLlJUgJbObMRoOgZtlJETAuRz67bJLLfTIwMDL9aNxGuVgdCJ6EaEUoxPAbFm5ctPiD3qiSq2yQDAIEyJPiAgV1fi/AMPdvJclkYMrESCGyEDUHXUMBM/VXpVR7SdjsTfxF27bXdwyGYmToVaRlgAe2idTQXUcX4FTs8OsaE3bxBBJItKAu8BiXMExoPOp0wGGGrLf0MXAXRCh5BgEOp1+GtW+12MvsfEluGUNcHhAd9GAAU+ALOWRqcs86IHYrEZB/Fth5hm8TZrcKFSI+iIOhn1JJoeki/aH4lQtYOzoPmrExmIN12/h/aUIFz8zA2ANTWVt+GMNZ8ZlZ7xsy7ZQXfL3kmCDABU1bl7CuQQ+JWCdlsgZRr4UJaVXxHQdfM0YvYhSWLYi8SwAbLlQEbxAB6VOmiut5/wAlOsEnKVtWFDEksLFo5AIIDZlJAM/8wyNaIs42/CwxUsGbKiojZVkyoUAMng1YQx8QA1q92ey2HVkaGLIFAJIkgbZoAnYD2UZhOCWLS5EVlWZgO4121hhO9WoJAvLfYofAOJXziQZxF4AsHgu6ZZKgqvIBRMt4iV33rpN67lG+p20mhL+Cw9tXdrdsA6uWUQTJMmfMn30k4xxe3btEggiJ0OhHICOXShk1FEjF5JaI07fWVuYWfrKZBAJ2BkSBoYneub8FDXnCrrJgAaZm3ieQA1J5DzIBZ8D7SgXXV2LK5P8ADZcwZes8joIgV0fgXAsk3bdx8pUQjkyky7anUzKjXWEFZZR6rujqYuIXD4+X9AfhvCrWGRGvNNxj4AM2pA2t2klnIHMyY5gU9PEUtoScPdUDM2Y2tCTJJITMyyTqStA8Kc21TEG2bl/E/RAIBW3la4qSx8KhRrG7MTz00GPxTNF/C22SSe7OWVIP8MguxDGN9BrtWnHFJaI5mbLLI7bHHD8VbxNi3iLRlLihl56Hl6jUEeVYRQdnjaFsO6kizeSAhUDK2U3EOm0qHUjXXJEayXfxFvNAdZ0MZhMGeW+4PxomJMrkvyocVKXHtifGYJ/lVVBHtJ+FdZYxvXz58oHF++xV0AgqruFIMiJ3BG8xPu6ULG41qVm62/voa6da3zTNQ3DqaiQ1ssHZxLeQu/UgTqD/AIdzH6VOywCAZHXaehigODIWthVBJLEAASTzpg1tgoJ0zTA56RuOW9a8RhyvUX8Rw+e2zfWQa/zJ+q/hPQUrwa6Ejl+FWrDG45FlMzEtKII3gk78o39KR462LJuW4iRIEaqCTInyMj2VJxrUGM70E9xpJNeWxJrw1ImlJGmXjUNSuKiNQg0uXSzFjuT8KlS8FEnU8qAS5v614LmZtaoKwxcU2YMTryjSB5UzxHFToFMKo+NIDiAWFeXb86DYVabJYxuY9pmT76ddmOLMveQxloBM8unp+lVIPRmAuQdDrS8keaLQ3FOpJl5scShgxMkEH1rouG4lmwtsqWOXwPkzFiFRmWCoJXPFvXo/WuLjPvEe6rF2e7SXMMwmRy1HLeGXSV1JBGokxIJBzQjyGnJ750TiXD7QX+ALztuoBuiSrDKhzDLrnaGOqnxTpIhs4K+mvzQh84aWu2dgytHhI1OXxNBJgTMAA7gvbmywGYRPR0I/7ire9RTzG4pb9oi0QCQYbQlSRuIkfj6U9ST2M7g1uUjtrx4W7gVJJXwSuviMOw9iqn+fyNWTsneuXbYvM0Iw0RtwdtZ5dK5zd4Net3X750WNI8V0NPi3OU7mc2pJJNWjAcQV7Bw4uBHj+G4GYI3LMGA0O0xzpMZ1M15Md4kkXs3kH1l94rQ4u39ofj+FUY9mMblm5jGHkiqPYIG9S4XsLcIm9i7xn6odtPWDqaL2lt0osydCKVuRcXx1saz+/bQt3j9hd7iD71xF/E0gTsBhidc7/eYn8acYTsbg7ZnuEJ89fhRwyzk/hBlDHHv+x7/4ow0SLin7pL/+kGtD2ot/VS433bVz8wKdJhEGyqPZXpUDkK0CbSKPxXiV3FXDZKFLeQMM6wwM7kSRyPupN2h4XbQI1+4xUAKLdtlBJ1PjbUj0C6daL+U/iK2mAAh7luA06wCZAA231NKD2bxz2LdxrOZioMBpgbiVGsxrE6VlnFtvQ6WKUVFa0FcJ4xw7C+OzYZbpESxZyPQkwPZFXLsn2o+cI4ca+EjlKsMp9zq491c94Bw/Ed8tq7ba2zmEcKVAOphxElSBvy8+V/4V2ZuW7gdmtAjmoaWBjMCNBBgEdCPWpFTBzLGl5m17O9jDJ3Su1glWV3a2CFRrYdWRWOuhHkx1kRSs8Ji490YW0GuZc39qva5QQP7rzNFcbsYfE3RZW9Fyxc8aZolWEHMhBDcmUlSJWJEk1LiMHd0XvyFH2ERTHqZA9gHspupkpA+BBX5th9D83QG5GoB7s21WTB1zMw8k1iRVI7e8XAxLL9NP4aFehQO7EHkR36D2HpT7jPaOxhLbW7JVrgnMZLKjHdrrTLP0WSzabDUcn4jxAO06neJ3MksS38zMSx8z0iisuMR2/EXWSLjsnIMSYHTXlVb4jdlyeteXsc7CCdOgoR2qN2ElRura1CxrZTvUTGpRTY97OmVcfZYN+/dTW9jHuGGjeRA230B3jWknZh/G69U+IP8AU1YMLbQI9yTnUwFyyJOxkGdAGJ9B1rXjinFMwZZVJh/CyLJ+cC4BcQsq5hmAYgCcg8R0J91VHtE5L6mSQST1l3P79aaXdSNuUTzPLekPFrua4Y2Gg9mn4zVZdETFqwGpGG1aoNa2Z5rOaDLh0qCt3atKhDbNXooy5ggOfsrbDXu7BAC67kiT75gD2VGmiJoA7o1o+9GXLmsyPZURiq1L0IAals3spBgGDsdj5GsyjpWZRVkLRwntDhrQk4cowGly2lpyD1m6PCfWTrvSTF8VZrzXQzkMf7xgxjzKgD0AAgaU27EcEGIvZmH8O3q24zE7LI5cz6edWDjhwym5YXB2IiCwQq6tv4XUgiJG86gzI0oZ5I7MOEHdoUcNxpuKWUHwxm0JCzoJI5E1aeAdpXsNvK8warfZrib8Pd3tIlzOuRlugsMszspX4zT/AIfjLeKaBg7amPoi5dC+oUHQ+hFZJJXaN0Juqki4X8Db4iRds3cjGBcVtREQCI2PKNj5c3HDezNjDRcYm442J016BR+ZNc8w/C8TYYvaLAAjfTfUAzoaf4Dtq9pgmKtGQdDEEeetWn37+JJRm1UXp4fUv9m2Sc7fS+zyUeXU0Stud6B4TxS1eXOjAjn5eR6U7w66ZjufhT4QSRgnadM0tYbroOg/OphaUcq2mo795UUu7BVGpZiAAPMnQU2gDcqOg91A48Kiltjyjmagw/aTB3Dlt4qy7ESFW4jEjqoB19lRIpvtmM5Aduv751CHOcX2NxGJuviMXcVTI7u4gJDjXdD9ALsvnJM71fOBYnMndnRrYC+qjRT7v3rTy9ZDLlIEERFV+1gDYeBrH0CenNT+/wAavlCc7Wo5AivGNai6CAetaXDQSdApWcJ+UKzdw/ELgLZluHvkzANCtMxI8JBDDSNqrt/jt06Tp0L3nEfde4V+Fd949wPCYrK2Jth8gMMWZIG5BKsJGnOqbxu7wmwMtrB2HeYkoCB56/SpUsiW5ohb0SOQ4jEs8ZjMbDQAfdUQB7BUFWTiGBW9cLJbRF6KMo9w0r232cU7tHp/Wg68O43pyK2qk6AE+gnQbnSpFwN1hItXCDsQjEH2xXT+wj4Lh+e5iHANzwIWUvour6gHKPEk9dKv/C+K4PFErh3S4QJISQQPMACKdF8ytCJtxdM+bL9lklXUq3MMCCPUGhzVr+VC5PE8QNYU21EkmALaaSdd599VM0aFtjfsw4F0k/ZI6wSR/t7atNnAuUZ8oCqpeWkTMiF6mB6amqz2ewpYMwEmD7hvVvTGX0tOwQi2Lg/iTmAbQBSpH3d56c6149ImTLrIQ4u7lVmH0pCr5MdzvuACfdVZc094ve3EzlWZ/meD0HIr8aQGlZXbGYlSMXnWgqQbVHShp6a1r2vKhA+5dqAmtS1eFquyGE1leCp8JhXuutu2pd20CqJJ/p57CqIQ16TV/wCF/J4qgPi70f8Al2o+Nw/kPbViwljCYb/6ewgYfXIzv/maW+NIlngh8OHnIH+T7AOmHAFtjmOYnKdSY5+Q0oG72Wxr37zfN2ytcYqSyCRJg6t0p5a4vfzyCSPMmKMv8dYL4tDHX8KS8il2NKwuIjHYy4BN25bt6E5Qc7GNSABAJjzrc37GDWbSsXDZWZj4h1gDRfUD6w1pTxbj7NIzaTI/3+PupUFu3NlJkbnp7d4gD0AqkrDWhfOD9rc1wW2go/hy76e3U+ppHhlu4hmUDvJJ5SN9yToKG7JWLPfBXJcmVEEgCdPDsSda63wrhqWkCooURoIiPUUeLHz9w8uZYVfLqxX2R7KNbyG48MDmYIAARsFbTUewfSNXu2RsNhpQHDFJJJ+ysDpoJ+P5UaohvX9/v1rYoKOiOVkzSyO5Es1W8Jhhi7l3E3ALi2rly3hrTfQVrRNt7hU6G4bquoY/RVRES02Eg1ReNG7YR8ElsubmIe7bQXFtfOLVw3L72ldmUBhfaGUGTaJInUCmAgfhIOPZLT3WxFruc2LW6iDucSCkKuVQbba3Blk5e7UzrLWXgWI7hb9i9c8OGgrduGCcOy5la4x5rldSx3yZiZJqucQQ2javWuFHBG0VL4jNg7KpbDLmV+7veO0VzggjTQgZgIZ2Mbfdnu2bTB8UQLLXEYLZsWxAuXhoczM7utrRmzqDlhisCLBw3i2HxEmxet3csZu7dXidpynSYPuqbGWZWeY1FL+A9nlw1y7cVmY3Vth2eC7upuE3HYblu8AgABQgAAAADlhpV2VQot6HyNZjfoGvWG3p+tRYk+GqmtGSL1KZ2geVIILeU9TA/flVOHZ1rjTsOhk7+fpV8xWHDsq7yfhsKbm0oXQAaRoNOlcaFybaOi58qSKPgeyKn6xpl/4TQDqZHOrPh8NmYRprqfLlRowvLfzrRj4dyVsVLO09DhfyjWVsXrVgfVRnP+MqP/1U6+RDF/2q9b+3aB/ysP8A+jVe+UnF5+IXRocgRNQDy7z/AFxUnyc8TFriKXcqoCl0ELIAi2W5kn6k71shGopCJNtiDtpi+9x+Lucjfux6Biq/BRSM16zk6nc6n1NeGmixlwbEshJXly5EHQg1Yzxa53V2yPDaukMykDcETHMSRqfIbVUeHtDgdQR+f5U0vXGbQ8tvL86bGWlCpLWyLi9+WYRqWnnqIEfDXalhqXFXZb00qGly3GRVI9Y1pNbE1rVFns1qTWGtahCctXgFe21JICgkkwANST0AG5q3cF7A4i7DXiLKdD4nPoo0X/EZHShlJR3CjFy2KpbQsQqgsxMAASSeQAG5rpPAOEPg7cBJvOB3jATA+wD0HPqfZTfh3BsNghNq2WeNXPic9YP1R5ACl/EuLX2kKMq9BWPLm59I7G3Dg5fekb4+6QPGwnoDMUtOJI50CWcfSFRG7mIAGp0A8ztSlAe5j7C4u4/hWNtyYAHUnkPOmdrsdiby5+8EcsqnX/FcKz7jTDshwVVQXWXNLRbXkzCZuN5aHL0Andqedme1SYtr6KrI+HuFLinXmwVlPMHI3mIp8MVameefsVrC9jghJvLdUdQAVHqbbFgPXSrJheE27Kh7drONwVhp89K1PatjeuWbWGa81skNkv4Wd4kq10MuvUCi+JX8lkX1BtGA1xCQchMSSVJWVP0oMEAnkKdFuGqFNrJoVMdnsSMQb1iyqyZA1AU89xsd4rovDkuBB3pUvzy7Dyk7+tVLAdsZJVvpAxHORvTS32rs7FxPQEH47VUJQTbDyxyyio6Ui04I+Ij98j+M0ZcFUTEdtLaAsozMomNpA3/H8elW7heP79FuKPA6hlO2h199OWRSehmlhlFai7FY27inazhLhtohIu4kKrQ4/u7IcFXcH6bEELqv0py+4bBX8TNvHW7BtAZTaAFxbzafxSHH8NY2TUgkyTAkDiqY9b4XDLcFkGxlFv5oLQBuE4jvRcIu/QmMg+ND2uBv8/t3RgwpXFXrrYv+B4rTWbttVkP3p8TpoVjw+QqULsF4JfsAW8TiMNYW2cK+MRh3l02VTJMC5IDZbm6AbU44zxFb9vu0762fnGGS4D3lh8r3F0DghgCJEqetJLXA8W+EOHOGZGt8NxGFUtcskXbri2FyFLhIXwHVwu484aYyxibpu3/mlxT3+EdbTXMPnZbTAuQVum2NCYBYTFWWNezK5bTqXdgl++ql3dzlFxgAXclmgaak02uPoTHLnSvs5bcW3Ny21t3vXnyMUZlVnYrmNtmWYg6E0VjwWGXMV5mN49TtURGDty9P61o3SvVUD/eT8d6HxmMS2JZh6bnoNOWvPaibSWoKTb0Ajg8twHkAY9TpHs/SjEwxO+1EYK01yG0C7xufKTy9BPrRg7vUZ1kbiRp69Kyw4eEPh2GucnuCpbC7VlxoBPQGinsgiVII6ilnF7/d2bjH6qk096IBbnzd2mv58XiG/wDNcewEqPgBQWFv5GzfyuP8ysv+qtLtzMSx3JJPqdahvnShrsMvuCVlYazIaYLJMH/zFjrVgQoJDDXkfX4GKUYGzu1MrgmKtbC5PUTYi2VJnroetRg05xlkqMpHnoZHlqOtJJqmgouz015Nak15VBHpNazWV5UIfS3FuDWbS97ZtW0ZVCkqig93sNuh0pEeIou5k0d2I4387wSd5qyg2ruu4Ayn3oQ3vqkY4m1de226MVPnBgH0O/trLxOKpcxs4WdrlZZLvFlPpSTH4wfVpZexcjSgnvGs6hZpc62C7t+d6jw6rnzDcB2Hqqsw+IFA3XPOvcNiyrBokA6+Y5j3aUxKhcpWdss2rdqxbUsFVVQKZiIAAjz8udaWLtlGa5DgvGe41plzZZAzNlEASYJga0t7PcazYZIDXHQpbYKJMGAlw6/QKwxPLXmKgs8cxpKH5oyjKSywx8WXDMNY0g3bw217o9DWpGJ7hF/h1m5cNy2cTcYnM3dYm6qDnH/MCf4R1EgDWnTlbtpuasGUiCCNCCCDqD5GkGJ4tjv4vc4RyMg7sFGJD5MSxJjRgWtWRGn/ADR1qxYWxeu2XFxe4ctctrIJJA0DgabjX86umyWjjF5rhMZozJbJgRmJRSSxG8knyrOFcIuXroAk+Sgkn2chXU7vZTBW9bjN/ifLoBAACgHYCnfCbNlEXuEVbZGkCNjz5k779KqPDy3Y58RFLRMr/AOxluyBcuqXcMIUmQBtrGh1O20davGFvZdI8O0dPTyoVxmBXqCK8s3CwDDTMAep1FOUUkZJzcnbG6Nrpsf3+R99eu1KblskhlYqwnXcf5dtwKOGKPQH4fjUZSZNazEydqmoDEcUW39Mqvqw+A50qv8AaLNom3WD+H5z7KXOcY7ug4wctkPr18LoN/w9aSYriqCYOY8yNvf09JpXjMSbgySTzP70H+3nWlmxrrWafEvaC+bHRwreQTev3LoIVsn3d/fv7ooHB8LOcMTPP19vwpjhLesCmC2gCP35UqOB5JKc220W8nIuWIbk+jbG0EsRpoIEeUk+5SK4X8sfaXH2OI9zbu3cPZtqhsi0xtq4IBLHLGbx5lg6DLHr3ZrkMr/VYZSehmVnoPpD1IrlnEOGcdOKxF0Ya3dQ4jvLIuXbUWwqvbTKC2kqUYjqg51vM5fuymIvPgsNfvqVvPbQ3RGXNOmZl5NEN7xS35Tr3d4DEEaShUerSPxqXsBhsZZwNuxjZ79WYAl1uE25DBiyk7AldegpF8t+My4LJ9u4g90saqWxa3ODNbqC+DRIaTA3ol7YQfzc/Lyq0W9hTZST6a0aia6ia1t6lj5fiVH50XeaVEACBRoVJkNm4AWUCAaNRC0QCfL40EE0DbRofIdYoqYAHn+HmKiBYbh7Nrurj3XKXdci9RGkr9YkiI05etVOrDir7PqYMa+Y9DvSAihYcTQ15NSm1G+/SvQnlUCIa2CVJlrKhC9/JbxXusUbJkreG3LMoJ+K5vcKafKDh8t9bo2uLB++kKfeuSufYXEtauJdX6SMGHLUGYnz2rsHaXCHG4dDahmOS4moEiMrSfusrf4amRJwfkFjlyzObi4altYa5c+gjN6KSPfsKuXC+wyoQ1985+wkhfa259kVamwaqoRQAByA2HQAVy58QlpFWbUr3OVrwW99iPUr+tGcN7MXrrpbkLnJALTGgJO3pV5OBDawcoOvn5VNwlZxtkRtnMfZGRoHxFDDiJSmo+LLnGKi2vA04B2KxGHYN85VY2KoW0mSrBiMyE6xoQdQRrN8w1i2PpSx8jA90zUTtQ9y+K7Kxo5ryyZmP7W2bQKoJI6kKPhJPsFJX4nisYZSLNsfXIILTP0eo9I9ehOE4ZYt+NbYLEzmbxEE6yM2i+wVLcukmJ0/fOnQSjsv1+/7GPJjXwrXxf8AX36A+E4FaBm4zXWPNjAJ323PtJpwigDKoCgaDTT3DlNR2BAA6e34mtMXjrdoZrrqg8zv6Dc1U5t7sW5Sm9Q63W6wB0Gp/M1SeJ9vUXSwhY/afwj2Dc1VsZx6/iCe9uGPsjwr7hv7axZOKhHbU0Y+EnLfQ6Rj+0+HtHKHzv8AZTX3nYVX8Z2rvXNEi2PLUx94/lVWw4j27elTBqxZOKnLbQ2Q4aEfMYnEfWJJPUma2/4rl0peTWlvDy69AZM/CPbFZrHUi1YPFaSd+lGDEHYbmkdu/rHIan15UbhLv1t+X7/fKopiZQHuBulDJ1B3pqxnWq9avg6E0z4fe8OU1u4fKvhMmWHcZ4fEQIaCDvPOiERQPCzAdAZ90gx7KV32GUA8yI9eVFCtiEBOdVnLudyZJPtOp9tct+VwvcuYaxbUs7Z2Cjygf6t66QWAkkwKrXFsdbV2uGJiB1j9JoJukHji5M5ZxDsbjLdvvO7Rj9lWBceyIPsJqqtw7EPOWxePWLVwx/211ez2kD3GViBm2AB09v72ohePqQ4BhlOk6jYH8ZpfWof7PbOQ4Ph15WIezcQMMuZ7bKoMggkkdRHtpm3CV53NPJf61cuP9qjdwt60yiSsgjqpDDT/AA1z/wCdnrT8OVSRnz4XBk2PwiInhmZAJJ5SNI2iluYAfrRF67IIoJCIkmjYtI9v3so8Ok70Pbu6zAmtbzyZqM0IRIWlpNemtFapBUIanSo63atahAgrXTuwPEC2HRTqbb5RGpgj8II/y15WUOSVQk/JhRVyRdVGX751k6wP1qfDW52nzbmesefnWVlefx6PQ6EnpZ7irQUez3Uq7OAnGZuQtv8Aig/OsrK1YIrrR9RUm+my137lAkyaysr0COYSM9JsZ2jw9knxZ2H1U1952HvrKys/E5pY0q7mnh8UZ3ZX+I9s77iLYFpeo8Te87ewVXbl1nbM5LE82Mn3mvayuZOcp/EzowhGHwo87sn0omzYnSsrKS2NGC263C1lZSiz2Kmt3I0jfnWVlQpk56DnRlokQBWVlCwGFW3I1NMsNjYEen5fqfdWVlHBtbCpJNahVm8CVdhB1PsEx+NH3MaoUsT4QDJ9Jn8DWVldSGRtGRwVlR7X8UfuyyvMbhfqjrOzEc/WueY3jTZQp1PLzPWsrKuStmn4VSCeHAopuN9JhA8h0HSgbt0qC07/AO1ZWUlajHoLWvFiaRlyunTSvaytGLRtGTPqkzVrxqBzrWVlOM5rXhrKyoWeGvQaysqFHs1k1lZUIf/Z" alt="HR Analytics" className="w-full h-64 object-cover transition transform-transition hover:scale-105" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Detailed Solution Description */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Unlock deeper insights with HR analytics</h2>
              <p className="text-lg text-gray-600">
                Our HR analytics services provide the capabilities you need to understand your workforce from every angle, enabling smarter decisions and improved employee outcomes.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Employee Engagement and Retention Analytics</h3>
                <p className="text-gray-600 mb-6">
                  Measure and analyze employee engagement levels, identify key drivers of satisfaction, and predict potential turnover to implement effective retention strategies.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Performance Management Analytics</h3>
                <p className="text-gray-600 mb-6">
                  Gain insights into employee performance, identify high-potential individuals, and optimize performance review processes to foster growth and development within your organization.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Compensation and Benefits Analytics</h3>
                <p className="text-gray-600 mb-6">
                  Analyze compensation and benefits data to ensure fairness and competitiveness, optimize your reward strategies, and attract and retain top talent.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-4">Workforce Planning and Forecasting</h3>
                <p className="text-gray-600 mb-6">
                  Anticipate future workforce needs, identify skill gaps, and develop strategic plans to ensure you have the right people with the right skills at the right time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features and Benefits */}
        <section className="py-16 bg-repoz-off-white">
          <div className="main-container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">Key features & benefits of HR analytics</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore the powerful features and advantages our HR analytics solutions offer to empower your workforce management.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Improved Hiring Processes</h3>
                <p className="text-gray-600">Optimize your recruitment strategies to attract and secure top talent efficiently.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Increased Employee Engagement</h3>
                <p className="text-gray-600">Understand what drives employee satisfaction and implement strategies to boost engagement.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Reduced Employee Turnover</h3>
                <p className="text-gray-600">Identify factors contributing to attrition and develop targeted retention initiatives.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Enhanced Performance Management</h3>
                <p className="text-gray-600">Gain deeper insights into employee performance to facilitate growth and development.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Data-Driven HR Decisions</h3>
                <p className="text-gray-600">Make informed decisions based on reliable data and predictive analytics.</p>
              </div>
              <div className="glass-card rounded-xl p-8">
                <Lightbulb className="h-6 w-6 text-repoz-blue mb-4" />
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Optimized Workforce Planning</h3>
                <p className="text-gray-600">Strategically plan your workforce needs to align with your business objectives.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits of Strong Human Resource Analytics */}
        <section className="py-16 bg-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold text-repoz-soft-black mb-4">The power of effective HR analytics</h2>
              <p className="text-lg text-gray-600">
                Unlock significant advantages for your human resources department and overall organization by harnessing the power of data-driven insights.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Attract and Retain Top Talent</h3>
                <p className="text-gray-600 mb-4">Optimize your talent strategies to attract high-quality candidates and keep your best employees engaged.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Boost Employee Morale and Productivity</h3>
                <p className="text-gray-600 mb-4">Create a more positive and productive work environment by understanding and addressing employee needs.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Reduce Recruitment and Onboarding Costs</h3>
                <p className="text-gray-600 mb-4">Improve the efficiency of your hiring processes and minimize the expenses associated with employee turnover.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-repoz-soft-black mb-2">Drive Strategic Workforce Planning</h3>
                <p className="text-gray-600 mb-4">Align your workforce strategy with your overall business goals to ensure long-term success.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-repoz-blue to-repoz-dark-blue text-white">
          <div className="main-container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-6">Transform your HR practices with powerful analytics</h2>
              <p className="text-lg text-blue-100 mb-8">
                Contact our HR analytics experts today to learn how we can help you leverage your people data for strategic advantage.
              </p>
              <Button
                size="lg"
                className="bg-white text-repoz-blue hover:bg-blue-50 transition-colors rounded-full px-6 py-3"
              >
                <Link to="/contact">Explore HR Analytics Solutions</Link>
                <Link to="/contact"><ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Meeting Form Modal */}
      <MeetingForm isOpen={isMeetingFormOpen} onClose={() => setIsMeetingFormOpen(false)} />
    </div>
  );
};

export default HumanResourceAnalytics;