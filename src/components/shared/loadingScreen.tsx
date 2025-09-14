import Image from "next/image";

interface LoadingScreenProps {
    message?: String;
}

export default function LoadingScreen({ message }: LoadingScreenProps) {
    return (
        <div className="relative flex h-screen flex-col items-center justify-center">
            <Image
                src="/assets/images/loading-img.png"
                alt="background-image"
                className="object-cover"
                fill
                priority
            />

            <div className="relative z-10 flex flex-col items-center">
                <Image
                    src="/assets/images/logo.svg"
                    alt="Tripto logo"
                    width={120}
                    height={60}
                    priority
                />

                <p className="mt-4 text-lg text-blue-900 drop-shadow-md">
                    {message || "Find your perfect stay in every city."}
                </p>

                <div className="mt-6 h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent"></div>

            </div>



        </div>
    )
}
