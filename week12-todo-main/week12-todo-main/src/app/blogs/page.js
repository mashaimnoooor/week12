import React from "react";
import Blogs from "@/components/blog";
import { todoApi } from "@/lib/api";

const page = async () => {
	try {
		const todos = await todoApi.getAll();
		return <Blogs todos={todos} />;
	} catch (error) {
		console.error("Error fetching todos:", error);
		return <Blogs todos={[]} />;
	}
};

export default page;
