export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-geulria-50 to-white">
      <div className="text-center">
        <h1 className="text-6xl font-bold tracking-tight text-geulria-800">
          Geulria
        </h1>
        <p className="mt-2 text-xl text-gray-500">글리아</p>
        <p className="mt-6 max-w-md text-lg text-gray-600">
          캔버스 위에 펼치고, 링으로 엮다.
          <br />
          AI와 함께 문서를 구조적으로 설계하세요.
        </p>
        <div className="mt-10 flex gap-4 justify-center">
          <a
            href="/document/new"
            className="rounded-lg bg-geulria-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-geulria-700 transition-colors"
          >
            새 문서 만들기
          </a>
          <a
            href="/auth"
            className="rounded-lg border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            로그인
          </a>
        </div>
      </div>
    </main>
  );
}
