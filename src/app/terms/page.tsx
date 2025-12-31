'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { ArrowLeft, FileText, Shield, Users, Package, AlertCircle, CheckCircle } from 'lucide-react'
import Link from 'next/link'

export default function TermsAndConditions() {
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
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Syarat & Ketentuan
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
              <FileText className="w-10 h-10 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Syarat & Ketentuan
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Selamat datang di <span className="font-semibold text-blue-600">PT SAKATO KARYA GEMILANG</span>. Syarat dan ketentuan ini mengatur penggunaan layanan material bangunan kami.
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Terakhir diperbarui: 1 Januari 2024
            </p>
          </div>

          {/* Key Principles */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Keamanan Transaksi</h3>
              <p className="text-sm text-gray-600">Setiap transaksi dilindungi dan dijamin keamanannya</p>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Package className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Kualitas Produk</h3>
              <p className="text-sm text-gray-600">Material bangunan berkualitas dengan garansi</p>
            </Card>
            
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Layanan Profesional</h3>
              <p className="text-sm text-gray-600">Tim ahli siap membantu kebutuhan Anda</p>
            </Card>
          </div>

          {/* Terms Content */}
          <Card className="p-8 mb-8">
            <CardContent className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Penerimaan Syarat & Ketentuan</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Dengan mengakses dan menggunakan layanan <span className="font-semibold text-blue-600">PT SAKATO KARYA GEMILANG</span>, Anda menyetujui dan terikat oleh syarat dan ketentuan ini. Jika Anda tidak setuju dengan bagian mana pun dari syarat ini, jangan gunakan layanan kami.
                  </p>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Definisi</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li><strong>"Perusahaan"</strong> adalah PT SAKATO KARYA GEMILANG</li>
                      <li><strong>"Layanan"</strong> adalah perdagangan material bangunan</li>
                      <li><strong>"Pelanggan"</strong> adalah pengguna layanan kami</li>
                      <li><strong>"Produk"</strong> adalah material bangunan yang kami jual</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Layanan Kami</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    <span className="font-semibold text-blue-600">PT SAKATO KARYA GEMILANG</span> menyediakan layanan:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Perdagangan besar berbagai macam material bangunan</li>
                    <li>Konsultasi kebutuhan material proyek</li>
                    <li>Pengiriman material ke lokasi proyek</li>
                    <li>Layanan purna jual dan garansi produk</li>
                    <li>Informasi harga dan ketersediaan stok</li>
                  </ul>
                  <div className="bg-yellow-50 p-4 rounded-lg border-l-4 border-yellow-400">
                    <div className="flex items-start space-x-2">
                      <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Perhatian</h4>
                        <p className="text-sm text-gray-600">Ketersediaan produk dapat berubah sewaktu-waktu tanpa pemberitahuan terlebih dahulu.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Pemesanan dan Pembayaran</h2>
                <div className="space-y-4 text-gray-600">
                  <h3 className="font-semibold text-gray-900">Proses Pemesanan</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Pemesanan dapat dilakukan melalui telepon, email, atau langsung ke kantor</li>
                    <li>Pelanggan harus memberikan informasi lengkap dan akurat</li>
                    <li>Konfirmasi pesanan akan dikirimkan melalui email atau WhatsApp</li>
                    <li>Minimum order untuk pengiriman adalah Rp 5.000.000</li>
                  </ul>
                  
                  <h3 className="font-semibold text-gray-900 mt-6">Syarat Pembayaran</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Pembayaran tunai: 100% di muka</li>
                    <li>Pembayaran transfer: 50% DP, 50% sebelum pengiriman</li>
                    <li>Pelanggan tetap: dapat dicicil sesuai kesepakatan</li>
                    <li>Pembayaran harus dilakukan sebelum batas waktu yang ditentukan</li>
                  </ul>
                  
                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-start space-x-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Metode Pembayaran</h4>
                        <p className="text-sm text-gray-600">Kami menerima transfer bank, tunai, dan pembayaran digital (QRIS, OVO, GoPay).</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Pengiriman dan Penerimaan</h2>
                <div className="space-y-4 text-gray-600">
                  <h3 className="font-semibold text-gray-900">Kebijakan Pengiriman</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Pengiriman gratis untuk area Tangerang Selatan minimum order Rp 10.000.000</li>
                    <li>Biaya pengiriman luar area akan disesuaikan dengan jarak</li>
                    <li>Waktu pengiriman: 1-3 hari kerja tergantung ketersediaan stok</li>
                    <li>Pelanggan harus hadir saat pengiriman untuk verifikasi</li>
                  </ul>
                  
                  <h3 className="font-semibold text-gray-900 mt-6">Penerimaan Barang</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Periksa kondisi dan jumlah barang saat menerima</li>
                    <li>Laporkan kerusakan atau kekurangan dalam 24 jam</li>
                    <li>Barang yang sudah diterima tidak dapat dikembalikan</li>
                    <li>Simpan bukti pembayaran untuk garansi</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Kualitas Produk dan Garansi</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Semua produk yang kami jual adalah:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Produk asli dari distributor resmi</li>
                    <li>Memiliki sertifikat standar nasional (SNI)</li>
                    <li>Dilengkapi dengan garansi dari pabrik</li>
                    <li>Dapat ditukar jika cacat produksi</li>
                  </ul>
                  
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Kebijakan Garansi</h3>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>Semen: garansi kekuatan sesuai standar</li>
                      <li>Besi: garansi komposisi kimia</li>
                      <li>Cat: garansi warna dan daya rekat</li>
                      <li>Keramik: garansi tidak retak</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Hak dan Kewajiban Pelanggan</h2>
                <div className="space-y-4 text-gray-600">
                  <h3 className="font-semibold text-gray-900">Hak Pelanggan</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Mendapatkan produk berkualitas sesuai spesifikasi</li>
                    <li>Menerima informasi yang jelas tentang produk</li>
                    <li>Mendapatkan layanan purna jual</li>
                    <li>Mengajukan keluhan jika ada masalah</li>
                  </ul>
                  
                  <h3 className="font-semibold text-gray-900 mt-6">Kewajiban Pelanggan</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Memberikan informasi yang akurat</li>
                    <li>Melakukan pembayaran tepat waktu</li>
                    <li>Memeriksa barang saat diterima</li>
                    <li>Menyimpan bukti transaksi</li>
                    <li>Mematuhi syarat dan ketentuan yang berlaku</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Pembatalan dan Pengembalian</h2>
                <div className="space-y-4 text-gray-600">
                  <h3 className="font-semibold text-gray-900">Kebijakan Pembatalan</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Pembatalan sebelum pengiriman: biaya admin 10%</li>
                    <li>Pembatalan saat pengiriman: biaya admin 25%</li>
                    <li>Pembatalan setelah barang diterima: tidak dapat dibatalkan</li>
                  </ul>
                  
                  <h3 className="font-semibold text-gray-900 mt-6">Kebijakan Pengembalian</h3>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Barang cacat produksi: dapat ditukar dalam 7 hari</li>
                    <li>Barang salah kirim: dapat ditukar tanpa biaya</li>
                    <li>Barang tidak sesuai pesanan: dapat dikembalikan</li>
                    <li>Barang yang sudah digunakan: tidak dapat dikembalikan</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Privasi dan Keamanan Data</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Kami melindungi data pribadi Anda sesuai dengan Kebijakan Privasi kami. Data yang kami kumpulkan digunakan untuk:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Memproses pesanan dan pengiriman</li>
                    <li>Memberikan layanan pelanggan</li>
                    <li>Menginformasikan promo dan produk baru</li>
                    <li>Meningkatkan kualitas layanan</li>
                  </ul>
                  <p>
                    Kami tidak akan membagikan data pribadi Anda kepada pihak ketiga tanpa persetujuan Anda.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Batasan Tanggung Jawab</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    <span className="font-semibold text-blue-600">PT SAKATO KARYA GEMILANG</span> tidak bertanggung jawab atas:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Keterlambatan pengiriman karena force majeure</li>
                    <li>Kerusakan akibat kesalahan penggunaan</li>
                    <li>Kerugian tidak langsung atau konsekuensial</li>
                    <li>Ketersediaan produk dari pemasok</li>
                    <li>Harga yang berubah tanpa pemberitahuan</li>
                  </ul>
                  
                  <div className="bg-red-50 p-4 rounded-lg border-l-4 border-red-400">
                    <div className="flex items-start space-x-2">
                      <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900">Force Majeure</h4>
                        <p className="text-sm text-gray-600">Bencana alam, kerusuhan, pemogokan, atau kejadian di luar kendali kami.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Sengketa dan Hukum</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Jika terjadi sengketa antara Pelanggan dan Perusahaan, kedua belah pihak sepakat untuk:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Menyelesaikan secara musyawarah terlebih dahulu</li>
                    <li>Mediasi melalui pihak ketiga yang netral</li>
                    <li>Penyelesaian melalui pengadilan jika diperlukan</li>
                    <li>Hukum yang berlaku adalah hukum Republik Indonesia</li>
                    <li>Yurisdiksi adalah Pengadilan Negeri Tangerang Selatan</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Perubahan Syarat & Ketentuan</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Kami berhak mengubah syarat dan ketentuan ini kapan saja. Perubahan akan diinformasikan melalui:
                  </p>
                  <ul className="list-disc list-inside space-y-2">
                    <li>Pemberitahuan di website resmi kami</li>
                    <li>Email ke pelanggan terdaftar</li>
                    <li>Pemberitahuan di kantor</li>
                  </ul>
                  <p>
                    Penggunaan layanan setelah perubahan berarti Anda menyetujui syarat yang baru.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Kontak Kami</h2>
                <div className="space-y-4 text-gray-600">
                  <p>
                    Jika Anda memiliki pertanyaan tentang syarat dan ketentuan ini, silakan hubungi:
                  </p>
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg">
                    <div className="space-y-3">
                      <div>
                        <span className="font-semibold text-gray-900">Perusahaan:</span>
                        <span className="ml-2">PT SAKATO KARYA GEMILANG</span>
                      </div>
                      <div>
                        <span className="font-semibold text-gray-900">Email:</span>
                        <span className="ml-2">info@sakatokarya.com</span>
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

          {/* Agreement Section */}
          <Card className="p-6 mb-8 bg-gradient-to-r from-blue-50 to-purple-50">
            <div className="text-center">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Terima Kasih</h3>
              <p className="text-gray-600 mb-4">
                Dengan menggunakan layanan <span className="font-semibold text-blue-600">PT SAKATO KARYA GEMILANG</span>, Anda telah membaca dan menyetujui syarat dan ketentuan ini.
              </p>
              <p className="text-sm text-gray-500">
                Terakhir diperbarui: 1 Januari 2024
              </p>
            </div>
          </Card>

          {/* Quick Actions */}
          <div className="text-center">
            <div className="space-y-4">
              <p className="text-gray-600">
                Kami berkomitmen untuk memberikan layanan terbaik untuk kebutuhan material bangunan Anda.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                    Kembali ke Beranda
                  </Button>
                </Link>
                <Link href="/privacy">
                  <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                    Lihat Kebijakan Privasi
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
              <FileText className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-lg font-bold">PT SAKATO KARYA GEMILANG</h3>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            Syarat dan ketentuan untuk layanan terpercaya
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