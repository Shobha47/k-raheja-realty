import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";

function ExploreMoreBtn(props) {
  return (
    <div className="explore-btn">
      <Link
        href={props.linkurl}
        id={props.btnid}
        target={props.linktarget}
        onClick={props.oncclick}
      >
        <span>
          <FontAwesomeIcon icon={faArrowRight} />
        </span>{" "}
        {props.linktext}
      </Link>
    </div>
  );
}

export default ExploreMoreBtn;
