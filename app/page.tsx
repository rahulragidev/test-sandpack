import CodeGenerator from "@/components/CodeGenerator";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-8 bg-gray-50 dark:bg-black">
      <div className="z-10 w-full max-w-6xl items-center justify-between font-mono text-sm">
        <h1 className="text-4xl font-bold text-center mb-4 text-black dark:text-white">
          AI App Generator
        </h1>
        <p className="text-center mb-8 text-gray-600 dark:text-gray-400">
          Describe your app and watch it come to life
        </p>
      </div>

      <CodeGenerator />
    </main>
  );
}
