import { processList } from "../../utils/data";
import { Container, Heading, Title } from "../../router";

export const Process = () => {
  return (
    <>
      <section className="process py-18 bg-white relative">
       
        <Container className="py-16 pt-24 text-blue-900">
          <Heading title="How It Works" subtitle="Easy 4 steps to win" />

          <div className="content grid grid-cols-1 md:grid-cols-4 gap-8 mt-8">
            {processList.map((item, index) => (
              <div key={index} className="p-8 bg-[#cfe9ff] rounded-xl flex items-center justify-center flex-col text-center">
                <div className="w-16 h-16">
                  <img src={item.cover} alt="" />
                </div>
                <Title level={5} className="my-3 font-normal text-blue-900">
                  {item.title}
                </Title>
                <p className="text-blue-900">{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
        <div className=" w-full py-16 rounded-t-[40px] z-10 absolute -bottom-20"></div>
      </section>
    </>
  );
};
