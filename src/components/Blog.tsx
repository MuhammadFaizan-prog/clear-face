import React from 'react';

interface BlogCardProps {
  image: string;
  title: string;
  excerpt: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ image, title, excerpt }) => {
  return (
    <div className="max-w-[1156px] justify-center items-stretch flex min-w-60 flex-col flex-1 shrink basis-[0%] pt-4">
      <div className="max-w-[1156px] w-full flex-1 px-2">
        <article className="border bg-[#FDFDFD] w-full overflow-hidden rounded-[10px] border-solid border-[#C4C4C4]">
          <div className="max-w-full w-[368px] bg-[#FDFDFD] rounded-[10px]">
            <div className="flex w-full flex-col overflow-hidden items-stretch justify-center">
              <img
                src={image}
                className="aspect-[1.5] object-contain w-full"
                alt={title}
              />
            </div>
            <div className="items-stretch flex w-full flex-col font-normal gap-[17.5px] p-4">
              <div className="w-full gap-4">
                <div className="w-full text-2xl text-[#112015] tracking-[-0.8px]">
                  <h3 className="text-2xl font-normal leading-9 tracking-[-0.8px]">
                    {title}
                  </h3>
                </div>
                <div className="w-full text-base text-[#696969] leading-6 mt-4">
                  <p className="text-base font-normal leading-6">
                    {excerpt}
                  </p>
                </div>
              </div>
              <div className="flex text-[15px] text-[#5c9269] mt-[18px]">
                <button className="text-[15px] font-normal leading-[22.5px] hover:underline">
                  Learn more
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};

const Blog: React.FC = () => {
  const articles = [
    {
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/8eb69b80d01af6fade46163df000ac05aa8e27a0?placeholderIfAbsent=true",
      title: "Discoloration Laser Benefits",
      excerpt: "Discover how our advanced laser technology\ncan transform your skin..."
    },
    {
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/57c63622fa4fa59300395b891d327bf03846ed98?placeholderIfAbsent=true",
      title: "Hot Body Project Results",
      excerpt: "See the amazing transformations from our\nbody contouring treatments..."
    },
    {
      image: "https://api.builder.io/api/v1/image/assets/ad83045f1af0427896d8ff21604a01b6/b5daf96322576cf71d8638f99a009fb25c1281b0?placeholderIfAbsent=true",
      title: "One Day Lifting Guide",
      excerpt: "Everything you need to know about our\nquick lifting procedures..."
    }
  ];

  return (
    <section className="items-center flex w-full flex-col bg-[#FFFBE9] max-md:max-w-full">
      <div className="w-[1220px] max-w-full pl-8 pr-10 pt-[84px] pb-[100px] max-md:px-5">
        <div className="max-w-[1140px] w-full gap-8 max-md:max-w-full">
          <div className="flex w-full justify-center flex-wrap">
            <div className="max-w-[1156px] min-w-60 flex-1 shrink basis-[0%] pt-4 max-md:max-w-full">
              <div className="max-w-[1156px] w-full px-2 max-md:max-w-full">
                <div className="items-center flex w-full gap-[12.39px] text-[#5c9269] flex-wrap pt-1 pb-px max-md:max-w-full">
                  <div className="justify-center items-center border self-stretch flex text-[15px] font-black whitespace-nowrap leading-none w-[17px] h-[17px] my-auto rounded-[8.5px] border-solid border-[#5C9269]">
                    <div className="self-stretch my-auto">
                      <div className="text-[15px] font-black leading-[15px]">+</div>
                    </div>
                  </div>
                  <div className="text-sm font-normal leading-[21px] self-stretch my-auto">
                    BLOG
                  </div>
                </div>
                <div className="w-full text-[56px] text-[#112015] font-normal tracking-[-1.3px] leading-[84px] max-md:max-w-full max-md:text-[40px] max-md:leading-[67px]">
                  <h2 className="text-[56px] font-normal leading-[84px] tracking-[-1.3px] max-md:max-w-full max-md:text-[40px] max-md:leading-[67px]">
                    Latest Articles From
                    <br />
                    Clear Face
                  </h2>
                </div>
              </div>
            </div>
            <div className="max-w-[1156px] min-w-60 text-sm text-white font-normal flex-1 shrink basis-[0%] pt-4 max-md:max-w-full">
              <div className="max-w-[1156px] flex w-full pt-4 px-2 max-md:max-w-full">
                <button className="bg-[rgba(92,146,105,1)] flex flex-col items-stretch justify-center px-6 py-3 rounded-[50px] max-md:px-5 hover:bg-[rgba(82,136,95,1)] transition-colors">
                  <div className="text-sm font-normal leading-[21px]">
                    More Articles
                  </div>
                </button>
              </div>
            </div>
          </div>
          <div className="flex w-full items-stretch justify-center flex-wrap mt-8">
            {articles.map((article, index) => (
              <BlogCard
                key={index}
                image={article.image}
                title={article.title}
                excerpt={article.excerpt}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
