'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, Shield, Eye, Lock, Database, UserCheck } from 'lucide-react'
import Link from 'next/link'

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-gray-600 hover:text-blue-600">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Kembali
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Kebijakan Privasi
                </h1>
              </div>
            </div>
            <div className="text-sm text-gray-600">
              PT SAKATO KARYA GEMILANG
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Kebijakan Privasi
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              <span className="font-semibold text-blue-600">PT SAKATO KARYA GEMILANG</span> berkomitmen untuk melindungi privasi dan keamanan data pribadi Anda dalam menggunakan layanan material bangunan kami.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Terakhir diperbarui: 1 Januari 2024
            </p>
          </div>

          {/* Privacy Principles */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Eye className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Transparansi</h3>
              <p className="text-sm text-gray-600">Kami jelas tentang data yang kami kumpulkan dan bagaimana menggunakannya</p>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Lock className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Keamanan</h3>
              <p className="text-sm text-gray-600">Data Anda dilindungi dengan enkripsi dan keamanan berlapis</p>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <UserCheck className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Kontrol</h3>
              <p className="text-sm text-gray-600">Anda memiliki kontrol penuh atas data pribadi Anda</p>
            </Card>
          </div>

          {/* Privacy Content */}
          <Card className="p-8 mb-8">
            <CardContent className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Informasi yang Kami Kumpulkan</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Kami mengumpulkan berbagai jenis informasi untuk menyediakan layanan material bangunan terbaik kepada Anda:
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Data Pribadi</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>Nama lengkap dan informasi kontak</li>
                      <li>Alamat email dan nomor telepon</li>
                      <li>Alamat pengiriman material</li>
                      <li>Informasi perusahaan (jika berlaku)</li>
                    </ul>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Data Transaksi</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>Riwayat pembelian material bangunan</li>
                      <li>Informasi pengiriman dan penagihan</li>
                      <li>Preferensi produk dan layanan</li>
                      <li>Data komunikasi dengan tim kami</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Penggunaan Informasi</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Informasi yang kami kumpulkan digunakan untuk:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Memproses dan mengirimkan pesanan material bangunan Anda</li>
                    <li>Menyediakan layanan pelanggan dan dukungan teknis</li>
                    <li>Menginformasikan produk dan promo terbaru</li>
                    <li>Meningkatkan kualitas layanan dan pengalaman pengguna</li>
                    <li>Memenuhi kewajiban hukum dan peraturan yang berlaku</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Perlindungan Data</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    <span className="font-semibold text-blue-600">PT SAKATO KARYA GEMILANG</span> melindungi data Anda dengan:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Enkripsi data selama transmisi dan penyimpanan</li>
                    <li>Akses terbatas untuk authorized personnel</li>
                    <li>Backup data teratur dan aman</li>
                    <li>Update keamanan sistem secara berkala</li>
                    <li>Kebijakan password yang kuat</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Berbagi Informasi</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Kami tidak menjual, menyewakan, atau membagikan data pribadi Anda kepada pihak ketiga, kecuali:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Dengan persetujuan eksplisit dari Anda</li>
                    <li>Untuk memproses pesanan (mitra pengiriman)</li>
                    <li>Untuk keperluan pembayaran (payment gateway)</li>
                    <li>Jika diwajibkan oleh hukum atau peraturan</li>
                    <li>Untuk melindungi hak dan keamanan kami</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Hak Anda Sebagai Pengguna</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Anda memiliki hak untuk:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Mengakses data pribadi yang kami simpan</li>
                    <li>Memperbarui atau mengoreksi data yang tidak akurat</li>
                    <li>Menghapus data pribadi Anda (dengan batasan tertentu)</li>
                    <li>Menolak pemasaran langsung dari kami</li>
                    <li>Meminta salinan data pribadi Anda</li>
                    <li>Mengajukan keluhan tentang penanganan data</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Cookies dan Teknologi Pelacakan</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Website kami menggunakan cookies untuk:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Mengingat preferensi dan pengaturan Anda</li>
                    <li>Menganalisis traffic dan penggunaan website</li>
                    <li>Menyediakan konten yang dipersonalisasi</li>
                    <li>Meningkatkan keamanan website</li>
                  </ul>
                  <p>
                    Anda dapat mengontrol penggunaan cookies melalui pengaturan browser Anda.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Penyimpanan Data</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Data pribadi Anda akan kami simpan selama:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Diperlukan untuk menyediakan layanan kepada Anda</li>
                    <li>Memenuhi kewajiban hukum dan perpajakan</li>
                    <li>Menyelesaikan sengketa dan menegakkan perjanjian</li>
                    <li>Melindungi hak dan keamanan pihak terkait</li>
                  </ul>
                  <p>
                    Setelah periode tersebut, data akan dihapus secara aman.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Perubahan Kebijakan</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Kami dapat memperbarui kebijakan privasi ini dari waktu ke waktu. Perubahan akan diinformasikan melalui:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Pemberitahuan di website kami</li>
                    <li>Email ke alamat yang terdaftar</li>
                    <li>Pemberitahuan langsung saat Anda login</li>
                  </ul>
                  <p>
                    Penggunaan layanan kami setelah perubahan berarti Anda menyetujui kebijakan yang diperbarui.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Kontak Kami</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Jika Anda memiliki pertanyaan tentang kebijakan privasi ini atau ingin melaksanakan hak Anda, silakan hubungi:
                  </p>
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
                    <div className="space-y-3">
                      <div>
                        <span className="font-semibold text-gray-900">Perusahaan:</span>
                        <span className="ml-2">PT SAKATO KARYA GEMILANG</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-900">Email:</span>
                        <span className="ml-2">privacy@sakatokarya.com</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-900">Telepon:</span>
                        <span className="ml-2">085285703582</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-900">Alamat:</span>
                        <span className="ml-2">Jalan Mushola Babusalam, Nomor 03, Kampung Pondok Aren, Desa/Kelurahan Pondok Kacang Timur, Kec. Pondok Aren, Kota Tangerang Selatan, Provinsi Banten</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="text-center">
            <div className="space-y-4">
              <p className="text-gray-600">
                Terima kasih telah mempercayai <span className="font-semibold text-blue-600">PT SAKATO KARYA GEMILANG</span> sebagai mitra material bangunan Anda.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Kembali ke Beranda
                  </Button>
                </Link>
                <Link href="/terms">
                  <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                    Lihat Syarat & Ketentuan
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Database className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold">PT SAKATO KARYA GEMILANG</h3>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            Privasi dan keamanan Anda adalah prioritas kami
          </p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-white transition-colors">Beranda</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privasi</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Syarat & Ketentuan</Link>
          </div>
          <div className="border-t border-gray-800 mt-6 pt-6 text-gray-400 text-sm">
            <p>&copy; 2024 PT SAKATO KARYA GEMILANG. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}