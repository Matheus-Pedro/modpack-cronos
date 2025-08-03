"use client"

// ...existing code...
import { useState, useCallback, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { Download, Eye, EyeOff, CheckCircle, AlertCircle, HelpCircle, ExternalLink } from "lucide-react"

export default function MinecraftModpackPanel() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [downloadProgress, setDownloadProgress] = useState(0)
  const [isDownloading, setIsDownloading] = useState(false)
  const [nickname, setNickname] = useState("")
  const [password, setPassword] = useState("")
  const [keepLoggedIn, setKeepLoggedIn] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [showSuccessAnimation, setShowSuccessAnimation] = useState(false)

  // Validação do formulário
  const isFormValid = useMemo(() => {
    const nicknameValid = nickname.length >= 3 && nickname.length <= 16 && /^[a-zA-Z0-9_]+$/.test(nickname)
    return nicknameValid && password.length >= 6
  }, [nickname, password])

  const handleRegister = useCallback(async () => {
    if (!isFormValid) return

    setIsLoading(true)
    setError("")

    try {
      await new Promise((resolve, reject) => {
        setTimeout(() => {
          // Simular registro bem-sucedido
          resolve(true)
        }, 1500)
      })

      // Mostrar animação de sucesso
      setShowSuccessAnimation(true)

      // Aguardar animação e então mostrar tela logada
      setTimeout(() => {
        setIsLoggedIn(true)
        setShowSuccessAnimation(false)
      }, 2000)
    } catch (err: any) {
      setError("Erro ao criar conta. Tente novamente.")
    } finally {
      setIsLoading(false)
    }
  }, [isFormValid, nickname, password])


const handleDownload = useCallback(() => {
setIsDownloading(true);
setDownloadProgress(0);

  const interval = setInterval(() => {
    setDownloadProgress((prev) => {
      if (prev >= 100) {
        clearInterval(interval);
        setIsDownloading(false);

        const link = document.createElement('a');
        link.href = './modpacks/Cronos-2.1.zip';
        link.download = 'Cronos-2.1.zip';
        link.click();

        return 100;
      }
      return prev + 4;
    });
  }, 200);
}, [])


  const handleLogout = useCallback(() => {
    setIsLoggedIn(false)
    setNickname("")
    setPassword("")
    setDownloadProgress(0)
    setIsDownloading(false)
    setError("")
    setKeepLoggedIn(false)
    setShowSuccessAnimation(false)
  }, []) 

  const handleDiscordRedirect = useCallback(() => {
    // Substitua pela URL do seu servidor Discord
    window.open("https://discord.gg/HUKzew483G", "_blank")
  }, [])

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: "url('/minecraft-bg.png')",
      }}
    >
      {/* Overlay para melhor legibilidade */}
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          {showSuccessAnimation && (
            /* Animação de Sucesso */
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
              <div className="bg-black/90 backdrop-blur-sm rounded-lg p-8 border border-green-500/50 animate-in zoom-in-50 duration-500">
                <div className="text-center space-y-4">
                  <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto animate-pulse">
                    <CheckCircle className="w-12 h-12 text-white animate-bounce" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-xl animate-in slide-in-from-bottom-4 duration-700">
                      REGISTRO REALIZADO!
                    </h3>
                    <p className="text-green-400 text-sm font-semibold uppercase tracking-wider animate-in slide-in-from-bottom-4 duration-1000">
                      Bem-vindo ao CRONOSCRAFT MODPACK, {nickname}!
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <div className="w-8 h-1 bg-green-500 rounded animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {!isLoggedIn ? (
            <>
              {/* Logo do Servidor */}
              <div className="text-center mb-8">
                <div className="flex justify-center">
                  <img
                    src="/logo.png"
                    alt="Server Logo"
                    className="w-24 h-24 pixelated cursor-pointer transition-all duration-300 hover:scale-110 hover:rotate-12 hover:brightness-125 hover:drop-shadow-2xl"
                    style={{
                      imageRendering: "pixelated",
                      filter: "drop-shadow(4px 4px 8px rgba(0,0,0,0.8))",
                    }}
                  />
                </div>
              </div>

              {/* Formulário de Registro */}
              <div
                className={`bg-black/75 backdrop-blur-sm rounded-lg p-8 border border-gray-600/30 transition-all duration-500 ${showSuccessAnimation ? "opacity-50 scale-95" : "opacity-100 scale-100"}`}
              >
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleRegister()
                  }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor="nickname" className="text-white text-sm font-semibold uppercase tracking-wider">
                        NICKNAME
                      </Label>
                      <HelpCircle className="w-4 h-4 text-gray-400" />
                    </div>
                    <Input
                      id="nickname"
                      type="text"
                      value={nickname}
                      onChange={(e) => setNickname(e.target.value)}
                      className="h-12 bg-black/60 border-gray-600 text-white placeholder:text-gray-400 font-medium text-base focus:border-green-500 focus:ring-green-500/20 rounded px-2"
                      autoComplete="username"
                      maxLength={16}
                    />
                    {nickname && (nickname.length < 3 || nickname.length > 16 || !/^[a-zA-Z0-9_]+$/.test(nickname)) && (
                      <p className="text-red-400 text-xs">
                        Nickname deve ter 3-16 caracteres (apenas letras, números e _)
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-white text-sm font-semibold uppercase tracking-wider">
                      PASSWORD
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="h-12 bg-black/60 border-gray-600 text-white placeholder:text-gray-400 font-medium text-base focus:border-green-500 focus:ring-green-500/20 pr-12 rounded px-2"
                        autoComplete="new-password"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-2 top-2 h-8 w-8 p-0 text-gray-400 hover:text-gray-300 hover:bg-white/10"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                    {password && password.length < 6 && (
                      <p className="text-red-400 text-xs">Senha deve ter pelo menos 6 caracteres</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="keep-logged"
                        checked={keepLoggedIn}
                        onCheckedChange={setKeepLoggedIn}
                        className="border-gray-400 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600 rounded"
                      />
                      <Label htmlFor="keep-logged" className="text-white text-sm font-medium">
                        Keep me logged in
                      </Label>
                    </div>
                    <Button
                      type="button"
                      variant="link"
                      className="text-gray-300 hover:text-white text-sm p-0 h-auto underline"
                    >
                      Forgot password?
                    </Button>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 p-3 bg-red-900/30 border border-red-500/30 rounded text-red-300 text-sm">
                      <AlertCircle className="w-4 h-4" />
                      {error}
                    </div>
                  )}

                  <Button
                    type="submit"
                    className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-bold text-base uppercase tracking-wider disabled:opacity-50 transition-all duration-200 rounded"
                    disabled={!isFormValid || isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        REGISTERING...
                      </div>
                    ) : (
                      "REGISTER"
                    )}
                  </Button>

                  <div className="text-center space-y-3">
                    <p className="text-gray-300 text-sm">
                      Não tem acesso?{" "}
                      <Button
                        type="button"
                        variant="link"
                        className="text-white hover:text-gray-300 p-0 h-auto underline inline-flex items-center gap-1"
                        onClick={handleDiscordRedirect}
                      >
                        Acesse aqui
                        <ExternalLink className="w-3 h-3" />
                      </Button>
                    </p>

                    <Button
                      type="button"
                      variant="outline"
                      className="w-full h-10 border-gray-500 text-gray-300 hover:bg-white/10 bg-transparent font-semibold rounded"
                      onClick={handleDownload}
                    > 
                      DOWNLOAD MODPACK
                    </Button>
                  </div>
                </form>
              </div>
            </>
          ) : (
            /* Área pós-registro */
            <div className="bg-black/75 backdrop-blur-sm rounded-lg p-8 border border-gray-600/30 animate-in slide-in-from-bottom-4 duration-700">
              <div className="text-center space-y-6">
                {/* User Info */}
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-lg">{nickname}</h3>
                    <p className="text-green-400 text-sm font-semibold uppercase tracking-wider">REGISTERED</p>
                  </div>
                </div>

                {/* Modpack Info */}
                <div className="bg-black/40 rounded-lg p-4 space-y-3">
                  <h4 className="text-white font-bold text-sm uppercase tracking-wider">CRONOSCRAFT MODPACK</h4>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-xl font-bold text-green-400">v2.1.0</div>
                      <div className="text-xs text-gray-400 uppercase">VERSION</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-green-400">180+</div>
                      <div className="text-xs text-gray-400 uppercase">MODS</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-green-400">2.1GB</div>
                      <div className="text-xs text-gray-400 uppercase">SIZE</div>
                    </div>
                  </div>
                </div>

                {/* Download Section */}
                {!isDownloading && downloadProgress === 0 && (
                  <Button
                    onClick={handleDownload}
                    className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-bold text-base uppercase tracking-wider"
                  >
                    <Download className="w-5 h-5 mr-3" />
                    DOWNLOAD MODPACK
                  </Button>
                )}

                {(isDownloading || downloadProgress > 0) && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-white font-semibold text-sm">
                        {isDownloading ? "DOWNLOADING..." : "DOWNLOAD COMPLETE!"}
                      </span>
                      <span className="text-green-400 font-bold">{downloadProgress}%</span>
                    </div>
                    <Progress value={downloadProgress} className="bg-gray-700 h-2" />
                    {downloadProgress === 100 && (
                      <div className="flex items-center justify-center gap-2 p-3 bg-green-900/30 border border-green-500/30 rounded">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <p className="text-green-400 font-semibold text-sm uppercase">READY TO PLAY!</p>
                      </div>
                    )}
                  </div>
                )}

                <Button
                  variant="outline"
                  onClick={handleLogout}
                  className="w-full border-gray-500 text-gray-300 hover:bg-white/10 bg-transparent font-semibold"
                >
                  LOG OUT
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
