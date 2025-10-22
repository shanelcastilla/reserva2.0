'use client';
import Image from 'next/image';


export default function DecoracionComida() {
    return (
        <>
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { src: "/img/image1.jpg", alt: "Producto de comida 1", rating: 5 },
                        { src: "/img/image2.jpg", alt: "Producto de comida 2", rating: 4 },
                        { src: "/img/image3.jpg", alt: "Producto de comida 3", rating: 5 },
                        { src: "/img/image4.jpg", alt: "Producto de comida 4", rating: 4 },
                    ].map((image, index) => (
                        <div 
                            key={index}
                            className="group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl"
                        >
                            <div className="aspect-square">
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    width={400}
                                    height={400}
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            <div className="absolute bottom-4 left-4 flex space-x-1">
                                {[...Array(5)].map((_, i) => (
                                    <svg
                                        key={i}
                                        className={`w-6 h-6 ${i < image.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-800 to-amber-600 bg-clip-text text-transparent mb-6">
                        Sabores que Inspiran Momentos
                    </h2>
                    <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                        Bienvenidos a nuestro rincón culinario. Nos enorgullece ofrecer una 
                        experiencia gastronómica única, combinando ingredientes frescos con 
                        técnicas tradicionales para crear momentos inolvidables.
                    </p>
                </div>
            </div>
        </>
    );
}
