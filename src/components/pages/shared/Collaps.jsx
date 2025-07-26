import { FaQuestionCircle } from "react-icons/fa";

export default function Collaps() {
  return (
    <>
 <div>


<h1 className="font-bold text-3xl text-yellow-700 text-center flex items-center justify-center gap-2 mt-8">
  <FaQuestionCircle className="text-yellow-700 size-14 mt-4" />
  Frequently Asked Questions
</h1>

         <div class="container mx-auto    space-y-5 mt-16  mb-16 rounded-2xl">
    <div class="collapse collapse-arrow  border-yellow-500 border-2">
      <input type="radio" name="my-accordion-2" />
      <div class="collapse-title text-xl font-medium">
       Is there category based filtering?
      </div>
      <div class="collapse-content">
        <p>
         Yes ...
          </p>
      </div>
    </div>
    <div class="collapse collapse-arrow border-yellow-500 border-2">
      <input type="radio" name="my-accordion-2" />
      <div class="collapse-title text-xl font-medium">
        Can I delete my post?
      </div>
      <div class="collapse-content">
        <p>
         Yes! From the "My Post" page.
        </p>
      </div>
    </div>
    <div class="collapse collapse-arrow  border-yellow-500 border-2">
      <input type="radio" name="my-accordion-2" />
      <div class="collapse-title text-xl font-medium">
        Is my  info safe? </div>
      <div class="collapse-content">
        <p>
        yes! your  Info is always save.
             </p>
      </div>
    </div>
    <div class="collapse collapse-arrow border-yellow-500 border-2">
      <input type="radio" name="my-accordion-2" />
      <div class="collapse-title text-xl font-medium">
      How do I report a bad listing?
      </div>
      <div class="collapse-content">
        <p>
         We implement it future.
        </p>
      </div>
    </div>
  </div>
 </div>
    </>
  );
}