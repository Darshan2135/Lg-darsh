import type { Meta, StoryObj } from "@storybook/react";

import FormBuilder from "./FormBuilder";
import { useState } from "react";
import { Box, Button, Stack } from "@mui/material";

import type { FormConfig } from "./formTypes";

// ==========================================
// JSON CONFIGURATION
// ==========================================

const formConfig: FormConfig = {
  submitLabel: "Submit",
  resetLabel: "Reset",
  fields: [
    {
      name: "firstName",
      title: "First Name",
      type: "text",
      validation: "lettersOnly",
      isRequired: true,
      defaultValue: "Darshan",
      errorMessage: "First name is required",
      validationErrorMessage: "First name must contain only letters",
      helperText: "Enter your name as shown on your ID",
    },

    {
      name: "lastName",
      title: "Last Name",
      type: "text",
      validation: "lettersOnly",
      isRequired: true,
      defaultValue: "Sutagatti",
      errorMessage: "Last name is required",
      validationErrorMessage: "Last name must contain only letters",
    },

    {
      name: "email",
      title: "Email",
      type: "email",
      isRequired: true,
      defaultValue: "darshan@example.com",
      errorMessage: "Email is required",
      validationErrorMessage: "Please enter a valid email address",
      placeholder: "Enter your email address",
    },

    {
      name: "age",
      title: "Age",
      type: "number",
      isRequired: true,
      defaultValue: "",
      errorMessage: "Age is required",
      helperText: "Enter your age (only numbers)",
      validationErrorMessage: "Age must contain only numbers",
    },

    {
      name: "department",
      title: "Department",
      type: "select",
      isRequired: true,
      defaultValue: "",
      errorMessage: "Please select a department",
      helperText: "Select the department you belong to",
      validationErrorMessage: "Please select a valid department",
      // disabled: true,  //Change it DOnt forget
      options: [
        {
          label: "Engineering",
          value: "engineering",
        },
        {
          label: "Design",
          value: "design",
        },
        {
          label: "Testing",
          value: "testing",
        },
      ],
    },
  ],
};

// ==========================================
// STORYBOOK META
// ==========================================

const meta = {
  title: "Components/Molecules/FormBuilder",
  component: FormBuilder,
  tags: ["autodocs"],

  args: {
    config: formConfig,

    onSubmit: (values) => {
      console.log("Submitted Data:", values);
    },
  },
} satisfies Meta<typeof FormBuilder>;

export default meta;

type Story = StoryObj<typeof meta>;

// ==========================================
// DEFAULT STORY
// ==========================================

export const Default: Story = {};

// ==========================================
// EMPTY FORM
// ==========================================

export const EmptyForm: Story = {
  args: {
    config: {
      ...formConfig,
      fields: formConfig.fields.map((field) => ({
        ...field,
        defaultValue: "",
      })),
    },
  },
};

// ==========================================
// OPTIONAL FIELDS
// ==========================================

export const OptionalFields: Story = {
  args: {
    config: {
      ...formConfig,
      fields: formConfig.fields.map((field) => ({
        ...field,
        isRequired: false,
      })),
    },
  },
};

export const EmployeeRegistration: Story = {
  args: {
    config: {
      submitLabel: "Register",
      resetLabel: "Clear",
      fields: [
        {
          name: "employeeName",
          title: "Employee Name",
          type: "text",
          validation: "lettersOnly",
          isRequired: true,
          defaultValue: "",
          errorMessage: "Employee name is required",
          helperText: "Enter your full name",
          placeholder: "Enter employee name",
        },
        {
          name: "employeeEmail",
          title: "Work Email",
          type: "email",
          isRequired: true,
          defaultValue: "",
          errorMessage: "Work email is required",
          validationErrorMessage: "Enter a valid work email",
          placeholder: "name@company.com",
        },
        {
          name: "employeeId",
          title: "Employee ID",
          type: "text",
          isRequired: false,
          defaultValue: "EMP102",
          disabled: true,
          helperText: "Employee ID cannot be changed",
        },
        {
          name: "experience",
          title: "Years of Experience",
          type: "number",
          isRequired: true,
          defaultValue: "",
          errorMessage: "Experience is required",
          validationErrorMessage: "Enter numbers only",
        },
        {
          name: "team",
          title: "Team",
          type: "select",
          isRequired: true,
          defaultValue: "",
          errorMessage: "Please select a team",
          options: [
            { label: "Frontend", value: "frontend" },
            { label: "Backend", value: "backend" },
            { label: "QA", value: "qa" },
          ],
        },
      ],
    },
  },
};

export const DynamicConfigSwitch: Story = {
  render: function DynamicConfigSwitchStory(args) {
    const [formType, setFormType] = useState<"student" | "employee">("student");

    const studentConfig: FormConfig = {
      submitLabel: "Submit Student",
      resetLabel: "Reset Student",
      fields: [
        {
          name: "studentName",
          title: "Student Name",
          type: "text",
          validation: "lettersOnly",
          isRequired: true,
          defaultValue: "Anita",
          errorMessage: "Student name is required",
        },
        {
          name: "course",
          title: "Course",
          type: "select",
          isRequired: true,
          defaultValue: "",
          errorMessage: "Please select a course",
          options: [
            { label: "React", value: "react" },
            { label: "TypeScript", value: "typescript" },
          ],
        },
      ],
    };

    const employeeConfig: FormConfig = {
      submitLabel: "Submit Employee",
      resetLabel: "Reset Employee",
      fields: [
        {
          name: "employeeName",
          title: "Employee Name",
          type: "text",
          validation: "lettersOnly",
          isRequired: true,
          defaultValue: "Darshan",
          errorMessage: "Employee name is required",
        },
        {
          name: "department",
          title: "Department",
          type: "select",
          isRequired: true,
          defaultValue: "engineering",
          errorMessage: "Please select a department",
          options: [
            { label: "Engineering", value: "engineering" },
            { label: "Design", value: "design" },
          ],
        },
      ],
    };

    const selectedConfig = formType === "student" ? studentConfig : employeeConfig;

    return (
      <Box>
        <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
          <Button
            variant={formType === "student" ? "contained" : "outlined"}
            onClick={() => setFormType("student")}
          >
            Student Form
          </Button>

          <Button
            variant={formType === "employee" ? "contained" : "outlined"}
            onClick={() => setFormType("employee")}
          >
            Employee Form
          </Button>
        </Stack>

        <FormBuilder {...args} key={formType} config={selectedConfig} />
      </Box>
    );
  },
};
