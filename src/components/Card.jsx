import {Link} from "react-router-dom"

function Card() {
    return (
        <div className="w-full md:w-1/2 lg:w-1/3 xl:w-1/4 px-4 mb-8">
                <Link
                  to="ProdutoPage"
                  className="group block max-w-sm mx-auto md:max-w-none h-full border border-corContraste bg-white rounded-xl transform hover:scale-105 transition duration-500"
                >
                  <div class="flex items-center justify-between px-4 py-2">
                    <span className="text-base font-semibold">@saturn_ui</span>
                    <img
                      className="rounded-full w-12 h-12"
                      src="https://i.pinimg.com/564x/e7/14/cc/e714cc1d38e496ddcda4182f8f6c10b1.jpg"
                      alt=""
                    />
                  </div>
                  <div className="h-72">
                    <img
                      className="block w-full h-full"
                      src="https://i.imgur.com/UHd5vGv_d.webp?maxwidth=520&shape=thumb&fidelity=high"
                      alt=""
                    />
                  </div>
                  <div className="px-4 pt-4 pb-5">
                    <span className="block text-sm tetx-gray-800 mb-2.5">
                      This is example post
                    </span>
                    <div className="flex items-center">
                    <img
                        class="mr-1.5 w-5 h-5"
                        src="./src/assets/coracao.png"
                        alt=""
                      />
                      <span className="text-sm text-gray-500">12.903</span>
                    </div>
                  </div>
                </Link>
              </div>
    )
}


export default Card;